
import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext("CONTEXT TEST");

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("favorites")) || [];
        } catch {
            return [];
        }
    });

    const [toast, setToast] = useState(null);
    const [toastId, setToastId] = useState(0);

    const showToast = (message) => {
        setToast(message);
        setToastId((prev) => prev + 1);
    };

    const closeToast = () => {
        setToast(null);
    };

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = (product) => {
        const exists = favorites.some((item) => item.id === product.id);

        if (exists) {
            setFavorites((prev) =>
                prev.filter((item) => item.id !== product.id)
            );
            showToast("Removed from favorites");
        } else {
            setFavorites((prev) => [
                ...prev,
                {
                    ...product,
                    Image: product.Image || product.images?.[0],
                    cost: product.cost || product.amount,
                },
            ]);
            showToast("Added to favorites");
        }
    };

    const removeFavorite = (id) => {
        setFavorites((prev) => prev.filter((item) => item.id !== id));
    };

    const isFavorite = (id) => {
        return favorites.some((item) => item.id === id);
    };

    console.log("Provider value:", {
        favorites,
        toast,
        showToast,
        closeToast,
    });

    return (
        <FavoritesContext.Provider
            value={{
                favorites,
                toggleFavorite,
                removeFavorite,
                isFavorite,
                toast,
                toastId,
                showToast,
                closeToast,
            }}
        >
            {children}
        </FavoritesContext.Provider>
    );
};

export const useFavorites = () => useContext(FavoritesContext);
