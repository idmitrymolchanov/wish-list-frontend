import type { ItemBaseInfo } from "../api";
import { Fragment } from "react";

interface Props {
    items: ItemBaseInfo[];
    onItemClick: (id: string) => void;
}

function getPriorityClass(priority: number | null | undefined): string {
    if (priority == null || priority <= 4) return "priority-low";
    if (priority <= 8)                     return "priority-mid";
    return "priority-high";
}

export default function ItemList({ items, onItemClick }: Props) {
    if (!items.length) return <p>Список пуст</p>;

    return (
        <ul className="item-list">
            {items.map((item, index) => {
                const prev = items[index - 1];
                const priorityChanged = index > 0 && prev.priority !== item.priority;

                return (
                    <Fragment key={item.id}>
                        {priorityChanged && <li className="item-priority-divider" />}
                        <li
                            onClick={() => onItemClick(item.id!)}
                            className={`item-card ${item.reserved ? "reserved" : ""}`}
                        >
                            <div className="item-col-name">
                                <strong>{item.name}</strong>
                                <small>
                                    {item.createDate
                                        ? new Date(item.createDate).toLocaleDateString()
                                        : ""}
                                </small>
                            </div>

                            <div className="item-sep" />

                            <div className="item-col-price">
                                <span className="item-amount">{item.amount}</span>
                                <span className="item-currency">{item.currency}</span>
                            </div>

                            <div className="item-sep" />

                            <div className="item-col-priority">
                                {item.reserved ? (
                                    <span className="item-status">reserved 💚</span>
                                ) : (
                                    <span className={`item-priority ${getPriorityClass(item.priority)}`}>
                                        <i className="ti ti-flame" aria-hidden="true" />
                                        {item.priority ?? "—"}
                                    </span>
                                )}
                            </div>
                        </li>
                    </Fragment>
                );
            })}
        </ul>
    );
}