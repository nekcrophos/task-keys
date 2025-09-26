import { useState, useEffect } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const [items, setItems] = useState<IItem[]>(props.initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editValue, setEditValue] = useState<string>('');
    useEffect(() => {
        setItems(props.initialData);
    }, [props.initialData]);
    const sortedItems = [...items].sort((a, b) => {
        if (props.sorting === 'ASC') {
            return a.id - b.id;
        } else {
            return b.id - a.id;
        }
    });

    const handleEdit = (item: IItem) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    const handleSave = () => {
        if (editingId !== null) {
            setItems((prevItems) =>
                prevItems.map((item) =>
                    item.id === editingId ? { ...item, name: editValue } : item,
                ),
            );
            setEditingId(null);
        }
    };

    const handleCancel = () => {
        setEditingId(null);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSave();
        } else if (e.key === 'Escape') {
            handleCancel();
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEditValue(e.target.value);
    };

    return (
        <div>
            {sortedItems.map((item) => (
                <div key={item.id}>
                    {editingId === item.id ? (
                        <input
                            type="text"
                            value={editValue}
                            onChange={handleChange}
                            onKeyDown={handleKeyDown}
                            onBlur={handleSave}
                            autoFocus
                        />
                    ) : (
                        <span onClick={() => handleEdit(item)}>
                            {item.name}
                        </span>
                    )}
                </div>
            ))}
        </div>
    );
}
