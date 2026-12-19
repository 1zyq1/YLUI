import { Avatar, AvatarFallback, AvatarImage } from "ylui";

const members = [
  { initials: "AL", name: "Ada Lovelace", tone: "bg-[#635bff]/12 text-[#635bff]" },
  { initials: "GH", name: "Grace Hopper", tone: "bg-emerald-500/12 text-emerald-600" },
  { initials: "AT", name: "Alan Turing", tone: "bg-amber-500/14 text-amber-700" },
  { initials: "MJ", name: "Margaret Hamilton", tone: "bg-rose-500/12 text-rose-600" },
];

export function AvatarDemo() {
  return (
    <div className="flex flex-col items-center gap-7">
      <div className="flex flex-wrap items-end justify-center gap-5">
        {members.map((member, index) => (
          <div key={member.initials} className="flex flex-col items-center gap-2">
            <Avatar size={(["sm", "md", "lg", "xl"] as const)[index]}>
              <AvatarImage src="" alt={member.name} />
              <AvatarFallback className={member.tone}>{member.initials}</AvatarFallback>
            </Avatar>
            <span className="text-[11px] text-muted-foreground">
              {(["sm", "md", "lg", "xl"] as const)[index]}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2.5 rounded-full border border-border bg-surface py-1.5 pr-4 pl-1.5 shadow-[var(--yl-shadow-xs)]">
        <Avatar size="md">
          <AvatarFallback className="bg-[var(--yl-primary-soft)] text-[var(--yl-primary)]">
            YL
          </AvatarFallback>
        </Avatar>
        <div className="text-[13px]">
          <span className="font-medium text-foreground">YLUI Team</span>
          <span className="ml-2 text-muted-foreground">4 members</span>
        </div>
      </div>
    </div>
  );
}
