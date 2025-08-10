import {
  Box,
  Button,
  Heading,
  Image,
  Stack,
  Text,
  Wrap,
  WrapItem,
  Tag,
  SimpleGrid,
  List,
  ListItem,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Divider
} from "@chakra-ui/react";

export const RecipePage = ({ recipe, onBack }) => {
  const n = recipe.totalNutrients || {};
  const qty = (k) =>
    n?.[k] ? Math.round(n[k].quantity) + " " + n[k].unit : "-";

  return (
    <Box>
      <Button mb={4} onClick={onBack}>
        ← Back to all recipes
      </Button>

      <SimpleGrid columns={{ base: 1, lg: 2 }} gap={8}>
        <Image
          src={recipe.image}
          alt={recipe.label}
          w="100%"
          h="320px"
          objectFit="cover"
          rounded="md"
        />

        <Stack spacing={3}>
          <Heading>{recipe.label}</Heading>
          <Text><b>Meal:</b> {recipe.mealType?.join(", ") || "-"}</Text>
          <Text><b>Dish:</b> {recipe.dishType?.join(", ") || "-"}</Text>
          <Text><b>Total time:</b> {recipe.totalTime ? `${recipe.totalTime} min` : "-"}</Text>
          <Text><b>Diet:</b> {recipe.dietLabels?.join(", ") || "-"}</Text>

          <Box>
            <Text fontWeight="bold" mb={1}>Health labels</Text>
            <Wrap>
              {(recipe.healthLabels || []).map((h) => (
                <WrapItem key={h}><Tag>{h}</Tag></WrapItem>
              ))}
            </Wrap>
          </Box>

          {recipe.cautions?.length > 0 && (
            <Box>
              <Text fontWeight="bold" mb={1}>Cautions</Text>
              <Wrap>
                {recipe.cautions.map((c) => (
                  <WrapItem key={c}><Tag colorScheme="red">{c}</Tag></WrapItem>
                ))}
              </Wrap>
            </Box>
          )}
        </Stack>
      </SimpleGrid>

      <Divider my={8} />

      <SimpleGrid columns={{ base: 1, lg: 2 }} gap={8}>
        <Box>
          <Heading size="md" mb={3}>Ingredients</Heading>
          <Text mb={2}><b>Servings:</b> {recipe.yield || "-"}</Text>
          <List spacing={1}>
            {(recipe.ingredientLines || []).map((line, i) => (
              <ListItem key={i}>• {line}</ListItem>
            ))}
          </List>
        </Box>

        <Box>
          <Heading size="md" mb={3}>Total nutrients</Heading>
          <Table size="sm">
            <Thead>
              <Tr>
                <Th>Nutrient</Th>
                <Th isNumeric>Amount</Th>
              </Tr>
            </Thead>
            <Tbody>
              <Tr><Td>Energy (kcal)</Td><Td isNumeric>{qty("ENERC_KCAL")}</Td></Tr>
              <Tr><Td>Protein</Td><Td isNumeric>{qty("PROCNT")}</Td></Tr>
              <Tr><Td>Fat</Td><Td isNumeric>{qty("FAT")}</Td></Tr>
              <Tr><Td>Carbs</Td><Td isNumeric>{qty("CHOCDF")}</Td></Tr>
              <Tr><Td>Cholesterol</Td><Td isNumeric>{qty("CHOLE")}</Td></Tr>
              <Tr><Td>Sodium</Td><Td isNumeric>{qty("NA")}</Td></Tr>
            </Tbody>
          </Table>
        </Box>
      </SimpleGrid>
    </Box>
  );
};
