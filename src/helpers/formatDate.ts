const formatDate = (date: Date): string =>
    new Date(date).toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "short",
        day: "2-digit",
    });

export default formatDate