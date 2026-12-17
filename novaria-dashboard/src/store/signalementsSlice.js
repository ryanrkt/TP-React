import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as service from '../services/signalementsService.js'
import { deconnecter } from './authSlice.js'

const DUREE_CACHE = 60 * 1000 // 60 secondes

const etatInitial = {
  liste: [],
  statut: 'idle',
  erreur: null,
  erreurAction: null,
  chargeeA: null,
}

export const chargerSignalements = createAsyncThunk(
  'signalements/charger',
  async () => {
    return await service.recupererSignalements()
  },
  {
    condition: (options, { getState }) => {
      const { statut, chargeeA } = getState().signalements
      if (statut === 'chargement') {
        return false // une requête est déjà en cours
      }
      const recent = chargeeA !== null && Date.now() - chargeeA < DUREE_CACHE
      if (recent && !options?.forcer) {
        return false // données récentes : on les réutilise
      }
    },
  },
)

export const changerStatut = createAsyncThunk(
  'signalements/changerStatut',
  async ({ id, statut }) => {
    return await service.modifierStatut(id, statut)
  },
)

export const creerSignalement = createAsyncThunk(
  'signalements/creer',
  async (signalement) => {
    return await service.creerSignalement(signalement)
  },
)

const slice = createSlice({
  name: 'signalements',
  initialState: etatInitial,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Chargement
      .addCase(chargerSignalements.pending, (state) => {
        state.statut = 'chargement'
        state.erreur = null
        state.erreurAction = null
      })
      .addCase(chargerSignalements.fulfilled, (state, action) => {
        state.statut = 'succes'
        state.liste = action.payload
        state.chargeeA = Date.now()
      })
      .addCase(chargerSignalements.rejected, (state, action) => {
        state.statut = 'erreur'
        state.erreur = action.error.message
        state.erreurAction = action.error.message
      })
      // Changement de statut
      .addCase(changerStatut.pending, (state) => {
        state.erreurAction = null
      })
      .addCase(changerStatut.fulfilled, (state, action) => {
        const modifie = action.payload
        const index = state.liste.findIndex((s) => s.id === modifie.id)
        if (index !== -1) state.liste[index] = modifie
      })
      .addCase(changerStatut.rejected, (state, action) => {
        state.erreurAction = action.error.message
      })
      // Création
      .addCase(creerSignalement.pending, (state) => {
        state.erreurAction = null
      })
      .addCase(creerSignalement.fulfilled, (state, action) => {
        state.liste.unshift(action.payload)
      })
      .addCase(creerSignalement.rejected, (state, action) => {
        state.erreurAction = action.error.message
      })
      // Déconnexion : remise à zéro
      .addCase(deconnecter, () => etatInitial)
  },
})

export default slice.reducer