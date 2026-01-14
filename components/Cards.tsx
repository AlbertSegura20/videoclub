export default function Cards() {


    const cards = [
        {
            id: 1,
            title: "Card 1",
            body: "This is the body of card 1",
        },
        {
            id: 2,
            title: "Card 2",
            body: "This is the body of card 2",
        },
        {
            id: 3,
            title: "Card 3",
            body: "This is the body of card 3",
        },
        {
            id: 4,
            title: "Card 4",
            body: "This is the body of card 4",
        }
    ]
    
    return (
        <>

        <div className="content flex py-18 xl:py-0 gap-10 flex-wrap">
            {cards.map((card) => (
                <div 
                    key={card.id} 
                    className="h-32 w-64 bg-white shadow-xl 
                    rounded-2xl border border-gray-300 flex flex-col hover:scale-[1.02] 
                    transition-all duration-300 hover:shadow-2xl"
                >
                    <div className="cardHeader py-2 px-5 flex justify-start">
                        <p className="text-2xl font-mono text-center">
                            {card.title}
                        </p>
                    </div>
                    <div className="cardBody flex flex-col flex-1 text-center px-1">
                        <p className="text-xl font-serif">
                            {card.body}
                        </p>
                    </div>
                </div>
            ))}
        </div>
        
        </>
    )
}