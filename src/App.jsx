// src/App.jsx
import { useState } from "react";
import { Box, Container } from "@chakra-ui/react";
import { RecipeListPage } from "./pages/RecipeListPage";
import { RecipePage } from "./pages/RecipePage";

export const App = () => {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [query, setQuery] = useState("");

  // ⬇️ EXTRA CHALLENGE: add filters state here
  const [filters, setFilters] = useState({
    vegan: false,
    vegetarian: false,
    pescatarian: false,
  });

  return (
    <Box bg="gray.50" minH="100vh" py={6}>
      <Container maxW="6xl">
        {selectedRecipe ? (
          <RecipePage
            recipe={selectedRecipe}
            onBack={() => setSelectedRecipe(null)}
          />
        ) : (
          <RecipeListPage
            query={query}
            setQuery={setQuery}
            onSelect={(r) => setSelectedRecipe(r)}
            // ⬇️ pass filters + setter down to list page
            filters={filters}
            setFilters={setFilters}
          />
        )}
      </Container>
    </Box>
  );
};
