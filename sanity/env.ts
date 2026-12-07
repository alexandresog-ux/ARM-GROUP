const rawProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const rawDataset = process.env.NEXT_PUBLIC_SANITY_DATASET

if (!rawProjectId || !rawDataset) {
  throw new Error(
    'NEXT_PUBLIC_SANITY_PROJECT_ID et NEXT_PUBLIC_SANITY_DATASET doivent être définis.',
  )
}

export const projectId = rawProjectId
export const dataset = rawDataset
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01'
