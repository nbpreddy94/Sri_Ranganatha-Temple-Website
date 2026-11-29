import { Ornament } from "./ui";

const namas = [
  "Sri Ranganayaki Sametha Sri Ranganatha Parabrahmane Nama:",
  "Sri Bhumi Neela Sametha Sri Lakshmi Nrisimha Parabrahmane Nama:",
  "Srimate Satagopaya Nama: Srimate Ramanujaya Nama:",
  "Srimate Vedata Desikaya Nama: Srimate Sri Athivan Satakopa Yateendra Mahadesikaya Nama:",
  "Srimate Srivan Satakopa Sri Vedantadesika Yateendra Mahadesikaya Nama:",
  "Srimate Srivan Satakopa Sri Lakshminrisimha Divyapadukasevaka Srivan Satakopa Sri Narayana Yateendra Mahadesikaya Nama:",
  "Srimate Srivan Satakopa SriRanganatha Yateendra Mahadesikaya Nama:",
];

export function Invocation() {
  return (
    <section aria-labelledby="invocation-title" className="border-y border-line bg-surface">
      <div className="container-page py-5 text-center">
        <Ornament />
        <h2 id="invocation-title" className="sr-only">Acharya Parampara Invocation</h2>
        <ul className="mx-auto mt-3 max-w-3xl space-y-1 font-heading text-base leading-snug text-teak sm:text-lg">
          {namas.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <Ornament className="mt-3" />
      </div>
    </section>
  );
}
