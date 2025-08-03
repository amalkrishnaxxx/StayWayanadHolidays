const reviews = [
    {
        name: "Abijith Mukherjee",
        role: "Local Guide · 62 reviews",
        date: "23 weeks ago",
        stars: 5,
        comment: "Recently availed of their services to travel to Wayanad and Coorg. Excellent service. Punctual, reliable & stress guaranteed.",
    },
    {
        name: "Tannu Syed",
        role: "1 review",
        date: "21 Mar 2024",
        stars: 5,
        comment: "Stay Wayanad Holidays has been a great holiday guide to me & my family since 2018. All the properties & resorts suggested by him & booked through him have given a splendid 5 star-experience throughout. I would suggest contact StayWayanad Holidays if you have holiday plans in Kerala.",
    },
    {
        name: "Utharangal Home Stay Wayanad",
        role: "Local Guide · 41 reviews · 13 photos",
        date: "21 Mar 2024",
        stars: 5,
        comment: "",
    },
    {
        name: "Sumesh Surendran",
        role: "6 reviews · 2 photos",
        date: "21 Mar 2024",
        stars: 5,
        comment: "Thank you stàywayandholidays for your assistance and services during our family trip ,we had a great time in Wayanad.",
    },
    {
        name: "Abidhar Afsal",
        role: "Local Guide · 64 reviews · 6 photos",
        date: "19 Mar 2024",
        stars: 5,
        comment: "",
    },
    {
        name: "Faseem Isac",
        role: "Local Guide · 166 reviews · 175 photos",
        date: "19 Mar 2024",
        stars: 5,
        comment: "",
    },
    {
        name: "Asifin Afsal",
        role: "Local Guide · 3 reviews · 27 photos",
        date: "19 Mar 2024",
        stars: 5,
        comment: "",
    },
    {
        name: "Journeymood Tours",
        role: "4 reviews · 5 photos",
        date: "19 Mar 2024",
        stars: 5,
        comment: "",
    },
    {
        name: "THE TEATOURS GREEN AMPLE RESORTS",
        role: "1 review",
        date: "18 Mar 2024",
        stars: 5,
        comment: "Excellent service....highly recommended ..",
    },
    {
        name: "Sumith Surendran",
        role: "1 review · 1 photo",
        date: "16 Mar 2024",
        stars: 5,
        comment: "",
    },
];

export default function ReviewGrid() {

    const filteredReviews = reviews.filter((r) => r.comment.trim().length > 0);

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <h2 className="text-2xl font-bold mb-6 text-center">What Our Guests Say</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredReviews.map((review, index) => (
                    <div
                        key={index}
                        className="bg-white p-4 rounded-lg shadow hover:scale-105 transition-transform duration-300"
                    >
                        <div className="mb-2">
                            <p className="font-semibold">{review.name}</p>
                            <p className="text-xs text-gray-400">{review.date}</p>
                        </div>
                        <div className="flex items-center mb-2 text-yellow-500">
                            {"★".repeat(review.stars)}{" "}
                            {"☆".repeat(5 - review.stars)}
                        </div>
                        <p className="text-gray-700 text-sm">
                            {review.comment || "No comment provided."}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
