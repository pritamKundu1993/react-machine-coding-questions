import { useState } from 'react';
import './Accordian.css';

type AccordionItem = {
    title: string;
    content: string;
};

type AccordionProps = {
    items: AccordionItem[];
};

function Accordion({ items }: AccordionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    if (!Array.isArray(items) || items.length === 0) {
        return <p>No items available</p>;
    }

    const handleToggle = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    return (
        <div className="accordion">
            {items.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                    <div key={index} className="accordion-item">
                        <button className="accordion-title" onClick={() => handleToggle(index)}>
                            {item.title}
                            <span className={`arrow ${isOpen ? 'open' : ''}`}>▾</span>
                        </button>

                        <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                            <div className="accordion-inner">{item.content}</div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Accordion;
