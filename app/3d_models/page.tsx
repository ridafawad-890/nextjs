import { getAllModels } from "../lib/models"

export default async function ModelsPage() {
  const models = await getAllModels()
  return models.map((model: { id: string | number; name: string }) => (
    <p key={model.id}>{model.name}</p>
  ))
}