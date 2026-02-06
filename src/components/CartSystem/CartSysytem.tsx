import { useState, type ChangeEvent } from 'react';

import styles from './CartSystem.module.css';

import recipesData, { type Recipe } from '../../data/recipesData';

const RecipeFilterApp = () => {
    const [minRating, setMinRating] = useState<number>(4.0);
    const [cartCount, setCartCount] = useState<number>(0);

    // Filter recipes
    const filteredRecipes: Recipe[] = recipesData.filter((recipe) => recipe.rating >= minRating);

    // Average rating
    const averageRating: string =
        filteredRecipes.length === 0
            ? '0.00'
            : (
                  filteredRecipes.reduce((sum: number, recipe: Recipe) => sum + recipe.rating, 0) /
                  filteredRecipes.length
              ).toFixed(2);

    const handleRatingChange = (e: ChangeEvent<HTMLSelectElement>) => {
        setMinRating(Number(e.target.value));
    };

    return (
        <div className={styles.app}>
            <h1 className={styles.header}>🍽️ Recipe Explorer</h1>

            {/* Controls */}
            <div className={styles.controls}>
                <div className={styles.filter}>
                    <label>Filter by Rating:</label>
                    <select value={minRating} onChange={handleRatingChange}>
                        <option value={4.0}>4.0+</option>
                        <option value={4.3}>4.3+</option>
                        <option value={4.5}>4.5+</option>
                        <option value={4.7}>4.7+</option>
                        <option value={4.9}>4.9</option>
                    </select>
                </div>

                <div className={styles.cart}>Cart Items: {cartCount}</div>
            </div>

            {/* Average rating */}
            <div className={styles.average}>Average Rating: {averageRating}</div>

            {/* Recipes */}
            <div className={styles.recipes}>
                {filteredRecipes.map((recipe: Recipe) => (
                    <div key={recipe.id} className={styles.recipeCard}>
                        <img src={recipe.image} alt={recipe.name} className={styles.recipeImage} />
                        <h3 className={styles.recipeName}>{recipe.name}</h3>
                        <p className={styles.recipeCuisine}>{recipe.cuisine}</p>
                        <p className={styles.rating}>⭐ {recipe.rating}</p>

                        <button
                            className={styles.button}
                            onClick={() => setCartCount((prev: number) => prev + 1)}
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RecipeFilterApp;
