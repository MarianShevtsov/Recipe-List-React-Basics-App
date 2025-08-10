// src/pages/RecipeListPage.jsx
import {
  Box, Heading, Grid, Image, Stack, Text, Tag, Wrap, WrapItem,
  Input, Badge, Card, CardBody, Checkbox, HStack, Divider
} from "@chakra-ui/react";
import { data } from "../utils/data";

export const RecipeListPage = ({ query, setQuery, onSelect, filters, setFilters }) => {
  const recipes = (data?.hits || []).map((h) => h.recipe);

  // ⬇️ tiny helper to toggle a filter key
  const toggle = (key) => setFilters((f) => ({ ...f, [key]: !f[key] }));

  // ⬇️ apply both: label search AND health filters
  const filtered = recipes.filter((r) => {
    const q = query.trim().toLowerCase();
    const health = (r.healthLabels || []).map((x) => x.toLowerCase());

    // health filters (AND logic across checked boxes)
    if (filters.vegan && !health.includes("vegan")) return false;
    if (filters.vegetarian && !health.includes("vegetarian")) return false;
    if (filters.pescatarian && !health.includes("pescatarian")) return false;

    // text search (name or any health label)
    if (!q) return true;
    const inName = r.label?.toLowerCase().includes(q);
    const inHealth = health.some((lbl) => lbl.includes(q));
    return inName || inHealth;
  });

  return (
    <Box>
      <Heading size="lg" mb={4}>Winc Recipes</Heading>

      {/* Search */}
      <Input
        placeholder="Search by name or health label (e.g. vegan, gluten-free)…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        mb={3}
      />

      {/* ⬇️ EXTRA CHALLENGE FILTERS (right under search) */}
      <HStack spacing={6} mb={4}>
        <Checkbox isChecked={filters.vegan} onChange={() => toggle("vegan")}>
          Vegan
        </Checkbox>
        <Checkbox
          isChecked={filters.vegetarian}
          onChange={() => toggle("vegetarian")}
        >
          Vegetarian
        </Checkbox>
        <Checkbox
          isChecked={filters.pescatarian}
          onChange={() => toggle("pescatarian")}
        >
          Pescatarian
        </Checkbox>
      </HStack>

      <Divider mb={6} />

      {/* Cards */}
      <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap={6}>
        {filtered.map((r) => {
          const key = r.uri || `${r.label}-${r.source}`;
          const isVegan = r.healthLabels?.includes("Vegan");
          const isVegetarian = r.healthLabels?.includes("Vegetarian");
          return (
            <Card
              key={key}
              overflow="hidden"
              _hover={{ shadow: "lg", cursor: "pointer" }}
              onClick={() => onSelect(r)}
              tabIndex={0}
            >
              <Image src={r.image} alt={r.label} w="100%" h="200px" objectFit="cover" />
              <CardBody>
                <Stack spacing={2}>
                  <Heading size="md">{r.label}</Heading>
                  <Wrap>
                    {isVegetarian && <WrapItem><Tag>Vegetarian</Tag></WrapItem>}
                    {isVegan && <WrapItem><Tag>Vegan</Tag></WrapItem>}
                    {r.dietLabels?.length > 0 && (
                      <WrapItem><Badge colorScheme="purple">{r.dietLabels.join(", ")}</Badge></WrapItem>
                    )}
                  </Wrap>
                  {r.cautions?.length > 0 && (
                    <Text fontSize="sm"><b>Cautions:</b> {r.cautions.join(", ")}</Text>
                  )}
                  <Text fontSize="sm">
                    <b>Meal:</b> {r.mealType?.join(", ") || "-"} · <b>Dish:</b> {r.dishType?.join(", ") || "-"}
                  </Text>
                </Stack>
              </CardBody>
            </Card>
          );
        })}
      </Grid>
    </Box>
  );
};

