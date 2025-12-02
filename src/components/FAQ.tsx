import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
    {
        question: "Come sono organizzati gli orari?",
        answer: "L'impegno è di 3 ore settimanali (99 ore annuali), aggiuntive all'orario scolastico. Comprende: 1h di strumento (individuale/gruppo), 1h di teoria/lettura e 1h di musica d'insieme/orchestra. La frequenza è obbligatoria."
    },
    {
        question: "Devo comprare lo strumento?",
        answer: "La famiglia è tenuta a dotarsi dello strumento per lo studio quotidiano. La scuola può concedere strumenti in comodato d'uso gratuito solo in base alla disponibilità e per il primo periodo, ma l'acquisto è fortemente consigliato."
    },
    {
        question: "Posso cambiare strumento o ritirarmi?",
        answer: "No. Una volta ammessi, la frequenza è vincolante per l'intero triennio e diventa materia curricolare oggetto di Esame di Stato. Il cambio strumento è concesso solo in casi eccezionali di salute nel primo anno."
    },
    {
        question: "Bisogna saper già suonare?",
        answer: "No, il percorso è pensato per principianti. La prova attitudinale valuta solo le predisposizioni naturali (ritmo, orecchio, coordinazione) e non le competenze tecniche acquisite."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-4">Domande Frequenti</h2>
                    <p className="text-gray-600">Tutto quello che devi sapere sul nostro indirizzo musicale.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-gray-200 rounded-xl overflow-hidden transition-all duration-200 hover:border-[#C5A059]/50"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                            >
                                <span className="font-bold text-[#003366] text-lg">{faq.question}</span>
                                {openIndex === index ? (
                                    <ChevronUp className="text-[#C5A059]" />
                                ) : (
                                    <ChevronDown className="text-gray-400" />
                                )}
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="p-6 pt-0 text-gray-600 leading-relaxed bg-white border-t border-gray-100">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
