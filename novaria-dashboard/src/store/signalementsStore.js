import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit'
import { recupererSignalements } from '../api/fakeApi.js'

export const chargerSignalements = createAsyncThunk(
  'signalements/charger',
  async () => {
    return await recupererSignalements()
  },
)

const signalementsSlice = createSlice({
  name: 'signalements',
  initialState: {
    items: [],
    statut: 'idle',
    erreur: null,
  },
  reducers: {
    prendreEnCharge(state, action) {
      const signalement = state.items.find((s) => s.id === action.payload)
      if (signalement && signalement.statut === 'Nouveau') {
        signalement.statut = 'En cours'
      }
    },
    resoudre(state, action) {
      const signalement = state.items.find((s) => s.id === action.payload)
      if (signalement && signalement.statut === 'En cours') {
        signalement.statut = 'Résolu'
      }
    },
    ajouter: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(titre, quartier, urgent) {
        return {
          payload: {
            id: `SIG-${nanoid(5)}`,
            titre,
            categorie: 'Voirie',
            quartier,
            statut: 'Nouveau',
            anciennete: 0,
            urgent: Boolean(urgent),
            photo: false,
            description: `Signalement créé pour ${quartier} : ${titre}.`,
          },
        }
      },
    },
  },
  extraReducers(builder) {
    builder
      .addCase(chargerSignalements.pending, (state) => {
        state.statut = 'chargement'
        state.erreur = null
      })
      .addCase(chargerSignalements.fulfilled, (state, action) => {
        state.statut = 'succes'
        state.items = action.payload
      })
      .addCase(chargerSignalements.rejected, (state, action) => {
        state.statut = 'erreur'
        state.erreur = action.error.message
      })
  },
})

export const { prendreEnCharge, resoudre, ajouter } = signalementsSlice.actions
export default signalementsSlice.reducer
