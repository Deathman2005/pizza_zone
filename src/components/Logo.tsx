import Image from "next/image";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 group cursor-pointer ${className}`}>
      {/* Brand Icon (Custom logo.jpg) */}
      <div className="relative flex items-center justify-center w-10 h-10 rounded-full overflow-hidden shadow-lg border border-brand-cream/10 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
        <Image
          src="/logo.jpg"
          alt="Pizza Zone Logo"
          width={40}
          height={40}
          className="w-full h-full object-cover rounded-full"
        />
      </div>

      {/* Brand Text */}
      <div className="flex flex-col">
        <span className="font-serif text-lg font-black tracking-wider leading-none text-brand-cream group-hover:text-brand-yellow transition-colors uppercase">
          Pizza<span className="text-brand-red group-hover:text-brand-cream transition-colors">Zone</span>
        </span>
        <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-yellow leading-none mt-1">
          Navsari
        </span>
      </div>
    </div>
  );
}
