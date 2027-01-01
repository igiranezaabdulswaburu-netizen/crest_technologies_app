import { useCallback, useEffect, useState } from "react";
import { onAuthStateChanged } from "@firebase/auth";
import { ArrowDown, ArrowUp, RefreshCw, ShieldCheck, Trash2, UserRound } from "lucide-react";
import { firebaseAuth, isFirebaseConfigured } from "../lib/firebase";
import { useLocale } from "../useLocale";

export function AdminUsersPage() {
  const { locale, t } = useLocale();
  const [user, setUser] = useState(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(isFirebaseConfigured);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [users, setUsers] = useState([]);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [pageTokens, setPageTokens] = useState([""]);
  const [pageIndex, setPageIndex] = useState(0);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busyUid, setBusyUid] = useState("");

  const getAdminResponse = useCallback(async (url, options = {}, account) => {
    if (!account) throw new Error(t("admin.signInRequired"));
    const token = await account.getIdToken();
    return fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
    });
  }, [t]);

  const loadUsers = useCallback(async (pageToken = "", requestedPage = 0, account) => {
    setIsLoadingUsers(true);
    setError("");
    setNotice("");
    try {
      const query = pageToken ? `?pageToken=${encodeURIComponent(pageToken)}` : "";
      const response = await getAdminResponse(`/api/admin/users${query}`, {}, account);
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || t("admin.loadError"));
      setUsers(result.users);
      setNextPageToken(result.nextPageToken);
      setPageIndex(requestedPage);
    } catch (requestError) {
      setError(requestError.message || t("admin.loadError"));
    } finally {
      setIsLoadingUsers(false);
    }
  }, [getAdminResponse, t]);

  useEffect(() => {
    if (!firebaseAuth) return undefined;
    return onAuthStateChanged(firebaseAuth, (currentUser) => {
      setUser(currentUser);
      setIsLoadingAuth(false);
      if (currentUser) void loadUsers("", 0, currentUser);
    }, () => {
      setError(t("admin.authError"));
      setIsLoadingAuth(false);
    });
  }, [loadUsers, t]);

  function goToNextPage() {
    if (!nextPageToken) return;
    const nextPage = pageIndex + 1;
    setPageTokens((current) => [...current.slice(0, nextPage), nextPageToken]);
    void loadUsers(nextPageToken, nextPage, user);
  }

  function goToPreviousPage() {
    if (pageIndex === 0) return;
    const previousPage = pageIndex - 1;
    setPageTokens((current) => current.slice(0, pageIndex + 1));
    void loadUsers(pageTokens[previousPage], previousPage, user);
  }

  async function setUserDisabled(targetUser, disabled) {
    setBusyUid(targetUser.uid);
    setError("");
    setNotice("");
    try {
      const response = await getAdminResponse(`/api/admin/users/${encodeURIComponent(targetUser.uid)}`, {
        method: "PATCH",
        body: JSON.stringify({ disabled }),
      }, user);
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || t("admin.updateError"));
      setUsers((current) => current.map((item) => item.uid === result.uid
        ? { ...item, disabled: result.disabled }
        : item));
      setNotice(disabled ? t("admin.userDisabled") : t("admin.userEnabled"));
    } catch (requestError) {
      setError(requestError.message || t("admin.updateError"));
    } finally {
      setBusyUid("");
    }
  }

  async function deleteUser(targetUser) {
    if (!window.confirm(t("admin.deleteConfirm"))) return;
    setBusyUid(targetUser.uid);
    setError("");
    setNotice("");
    try {
      const response = await getAdminResponse(`/api/admin/users/${encodeURIComponent(targetUser.uid)}`, {
        method: "DELETE",
      }, user);
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || t("admin.deleteError"));
      }
      setUsers((current) => current.filter((item) => item.uid !== targetUser.uid));
      setNotice(t("admin.userDeleted"));
    } catch (requestError) {
      setError(requestError.message || t("admin.deleteError"));
    } finally {
      setBusyUid("");
    }
  }

  return (
    <section className="admin-page">
      <div className="admin-container">
        <header className="admin-heading">
          <span className="section-eyebrow"><span /> {t("admin.eyebrow")}</span>
          <h1>{t("admin.title")}</h1>
          <p>{t("admin.description")}</p>
        </header>

        {!isFirebaseConfigured ? (
          <p className="admin-message" role="alert">{t("admin.firebaseSetup")}</p>
        ) : isLoadingAuth ? (
          <p className="admin-message" role="status">{t("admin.loading")}</p>
        ) : !user ? (
          <p className="admin-message" role="alert">{t("admin.signInRequired")}</p>
        ) : (
          <>
            <div className="admin-toolbar">
              <span><ShieldCheck size={16} /> {user.email}</span>
              <button className="button button-outline" type="button" onClick={() => loadUsers(pageTokens[pageIndex], pageIndex, user)} disabled={isLoadingUsers}>
                <RefreshCw size={15} /> {t("admin.refresh")}
              </button>
            </div>
            {error && <p className="admin-message admin-error" role="alert">{error}</p>}
            {notice && <p className="admin-message admin-success" role="status">{notice}</p>}
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th scope="col">{t("admin.user")}</th>
                    <th scope="col">{t("admin.status")}</th>
                    <th scope="col">{t("admin.created")}</th>
                    <th scope="col">{t("admin.actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((account) => (
                    <tr key={account.uid}>
                      <td>
                        <span className="admin-user-name"><UserRound size={16} /> {account.displayName || account.email || account.uid}</span>
                        <small>{account.email || account.uid}</small>
                      </td>
                      <td>
                        <span className={`admin-status${account.disabled ? " is-disabled" : ""}`}>
                          {account.disabled ? t("admin.disabled") : t("admin.active")}
                        </span>
                        {!account.emailVerified && <small>{t("admin.unverified")}</small>}
                      </td>
                      <td>{account.creationTime ? new Date(account.creationTime).toLocaleDateString(locale) : "—"}</td>
                      <td className="admin-actions">
                        <button
                          className="button button-outline"
                          type="button"
                          onClick={() => setUserDisabled(account, !account.disabled)}
                          disabled={busyUid === account.uid || account.email === user.email}
                          title={account.disabled ? t("admin.enable") : t("admin.disable")}
                        >
                          {account.disabled ? <ArrowUp size={15} /> : <ArrowDown size={15} />}
                          {account.disabled ? t("admin.enable") : t("admin.disable")}
                        </button>
                        <button
                          className="button button-danger"
                          type="button"
                          onClick={() => deleteUser(account)}
                          disabled={busyUid === account.uid || account.email === user.email}
                          title={t("admin.delete")}
                        >
                          <Trash2 size={15} /> {t("admin.delete")}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!isLoadingUsers && users.length === 0 && (
                    <tr><td className="admin-empty" colSpan="4">{error ? t("admin.noUsers") : t("admin.empty")}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="admin-pagination">
              <span>{isLoadingUsers ? t("admin.loading") : `${t("admin.accountCount")}${users.length}`}</span>
              <div>
                <button className="button button-outline" type="button" onClick={goToPreviousPage} disabled={pageIndex === 0 || isLoadingUsers}>
                  <ArrowUp size={15} /> {t("admin.previousPage")}
                </button>
                <button className="button button-outline" type="button" onClick={goToNextPage} disabled={!nextPageToken || isLoadingUsers}>
                  {t("admin.nextPage")} <ArrowDown size={15} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
