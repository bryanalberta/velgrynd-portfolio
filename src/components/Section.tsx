import { ReactNode } from "react";
export default function Section({ id, title, subtitle, children }:{
  id?:string; title?:string; subtitle?:string; children:ReactNode;
}){
  return (
    <section id={id} className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {title && (
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold">{title}</h2>
            {subtitle && <p className="mt-2 max-w-2xl text-zinc-300/85">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
