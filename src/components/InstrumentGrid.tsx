import React, { useState } from 'react';
import { X, Music } from 'lucide-react';

const instruments = [
    {
        id: 'piano',
        name: 'Pianoforte',
        image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=2070&auto=format&fit=crop',
        description: 'Il re degli strumenti. Sviluppa coordinazione e orecchio armonico. Ideale per chi ama la completezza sonora.'
    },
    {
        id: 'clarinet',
        name: 'Clarinetto',
        image: 'https://images.unsplash.com/photo-1573871666457-7c7329118cf9?q=80&w=2070&auto=format&fit=crop',
        description: 'Strumento dal timbro caldo e versatile. Fondamentale nell\'orchestra e nel jazz, sviluppa grande controllo del fiato.'
    },
    {
        id: 'guitar',
        name: 'Chitarra',
        image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=2070&auto=format&fit=crop',
        description: 'Versatile e coinvolgente. Dalla classica al moderno, è perfetta per l\'accompagnamento e il solismo.'
    },
    {
        id: 'flute',
        name: 'Flauto Traverso',
        image: 'https://images.unsplash.com/photo-1573871669414-010dbf73ca84?q=80&w=1974&auto=format&fit=crop',
        description: 'Il soffio che diventa musica. Sviluppa il controllo della respirazione e una grande agilità tecnica.'
    }
];

export default function InstrumentGrid() {
    const [selectedInstrument, setSelectedInstrument] = useState<typeof instruments[0] | null>(null);

    return (
        <section id="strumenti" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-4">Scegli il tuo Strumento</h2>
                    <p className="text-gray-600">Quattro percorsi d'eccellenza per esprimere il tuo talento.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {instruments.map((inst) => (
                        <div
                            key={inst.id}
                            onClick={() => setSelectedInstrument(inst)}
                            className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
                        >
                            <img
                                src={inst.image}
                                alt={inst.name}
                                width={400}
                                height={320}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                                <h3 className="text-2xl font-bold text-white mb-1">{inst.name}</h3>
                                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-4 group-hover:translate-y-0 duration-300">
                                    Clicca per saperne di più
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modal */}
                {selectedInstrument && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative animate-in zoom-in-95 duration-200">
                            <button
                                onClick={(e) => { e.stopPropagation(); setSelectedInstrument(null); }}
                                className="absolute top-4 right-4 p-2 bg-white/80 rounded-full hover:bg-gray-100 transition-colors z-10"
                            >
                                <X size={24} className="text-gray-800" />
                            </button>

                            <div className="grid md:grid-cols-2">
                                <div className="h-64 md:h-auto">
                                    <img
                                        src={selectedInstrument.image}
                                        alt={selectedInstrument.name}
                                        width={600}
                                        height={400}
                                        loading="eager"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-8 md:p-12 flex flex-col justify-center">
                                    <div className="text-4xl mb-4 text-[#003366]">
                                        <Music size={48} />
                                    </div>
                                    <h3 className="text-3xl font-bold text-[#003366] mb-4">{selectedInstrument.name}</h3>
                                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                        {selectedInstrument.description}
                                    </p>
                                    <button
                                        onClick={() => setSelectedInstrument(null)}
                                        className="self-start px-6 py-3 bg-[#C5A059] text-white font-semibold rounded-lg hover:bg-[#b08d4b] transition-colors"
                                    >
                                        Chiudi
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
