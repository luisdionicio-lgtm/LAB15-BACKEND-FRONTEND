import Link from "next/link";
import { currentUser } from "@/lib/auth";
import Icon from "./Icon";
import Logout from "./Logout";
export default async function Navbar() {
  const user = await currentUser();
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>EL SIGUIENTE NIVEL EMPIEZA AQUÍ</span>
          <span>Mini Marketplace · Tecnología con intención</span>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav">
          <Link className="brand" href="/">
            <span className="brand-symbol">N</span>
            <span>
              NEXO<span className="brand-dot">.</span>
              <small>TECH MARKETPLACE</small>
            </span>
          </Link>
          <nav aria-label="Navegación principal">
            <Link href="/">Inicio</Link>
            <Link href="/#productos">Explorar tecnología</Link>
            {user?.role === "ADMIN" && (
              <Link className="nav-admin" href="/admin">
                <Icon name="grid" size={16} />
                Administración
              </Link>
            )}
          </nav>
          <div className="account-nav">
            {user ? (
              <>
                <span className="account-name">
                  <Icon name="user" />
                  <span>
                    {user.nombre.split(" ")[0]}
                    <small>
                      {user.role === "ADMIN" ? "Administrador" : "Mi cuenta"}
                    </small>
                  </span>
                </span>
                <Logout />
              </>
            ) : (
              <Link className="login-link" href="/login">
                <Icon name="user" />
                Mi cuenta
              </Link>
            )}
          </div>
        </div>
      </header>
    </>
  );
}
