import { KztLogo } from "@/components/ui/kzt-logo"
import { NetworkField } from "@/components/ui/network-field"

export function HeroEmblem() {
  return (
    <div className="relative flex size-[340px] items-center justify-center sm:size-[380px]">
      <NetworkField
        className="inset-[-14%] mask-[radial-gradient(circle_at_center,transparent_18%,black_54%,transparent_96%)] opacity-70"
        connectionDistance={78}
        particleCount={54}
        speed={0.2}
      />
      <div className="absolute inset-0 animate-[spin_25s_linear_infinite] rounded-full border border-(--app-accent-border)" />
      <div className="absolute inset-[11%] animate-[spin_18s_linear_infinite_reverse] rounded-full border border-(--app-accent-border)" />
      <div className="absolute inset-[21%] animate-[spin_12s_linear_infinite] rounded-full border border-(--app-accent-border)" />
      <div className="absolute size-[200px] animate-[pulse_3s_ease-in-out_infinite] rounded-full bg-[radial-gradient(circle,var(--app-accent-glow)_0%,transparent_70%)]" />

      <KztLogo className="relative z-10 size-[160px] drop-shadow-[0_0_20px_var(--app-accent-glow)]" />
    </div>
  )
}
