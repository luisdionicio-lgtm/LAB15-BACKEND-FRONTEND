import Link from "next/link";
import Icon from "@/components/Icon";
import { requireUser } from "@/lib/auth";
export default async function Denied() {
  await requireUser();
  return (
    <section className="container denied">
      <span className="denied-icon">
        <Icon name="shield" size={42} />
      </span>
      <span className="eyebrow dark">ACCESO RESTRINGIDO</span>
      <h1>Este espacio es para administración.</h1>
      <p>
        Tu cuenta de cliente tiene acceso al catálogo y a los detalles de cada
        producto.
      </p>
      <Link className="button" href="/">
        Volver al marketplace
      </Link>
    </section>
  );
}
