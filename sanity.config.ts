'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { dataset, projectId } from './sanity/env'
import { schemaTypes } from './sanity/schemaTypes'
import { armGroupStructure } from './sanity/structure'

export default defineConfig({
  name: 'arm-group',
  title: 'ARM GROUP',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [structureTool({ structure: armGroupStructure })],
  schema: {
    types: schemaTypes,
  },
})
