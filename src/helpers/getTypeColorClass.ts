const getTypeColorClass = (type: string): string => {
    switch (type) {
        case "Feu":
            return "bg-orange-500 text-white";
        case "Eau":
            return "bg-sky-500 text-white";
        case "Plante":
            return "bg-green-500 text-white";
        case "Poison":
            return "bg-purple-500 text-white";
        case "Insecte":
            return "bg-lime-500 text-slate-900";
        case "Electrik":
            return "bg-yellow-400 text-slate-900";
        case "Normal":
            return "bg-slate-200 text-slate-800";
        case "Vol":
            return "bg-indigo-400 text-white";
        case "Fée":
            return "bg-pink-400 text-white";
        default:
            return "bg-slate-300 text-slate-800";
    }
};
export default getTypeColorClass