import SidebarNavItem from "./SidebarNavItem";

export default function SidebarNavGroup({ group, onNavigate }) {
    return (
        <div>
            <p className="px-3 pb-1.5 text-[11px] font-semibold text-zinc-500">
                {group.label}
            </p>
            <ul className="space-y-0.5">
                {group.items.map((item) => (
                    <li key={item.key}>
                        <SidebarNavItem
                            item={item}
                            isActive={
                                item.route !== null &&
                                (item.routePattern
                                    ? route().current(item.routePattern)
                                    : route().current(item.route))
                            }
                            onNavigate={onNavigate}
                        />
                    </li>
                ))}
            </ul>
        </div>
    );
}
