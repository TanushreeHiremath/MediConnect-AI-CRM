import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface InteractionState {
  doctor_name?: string;
  interaction_type?: string;
  interaction_date?: string;
  interaction_time?: string;
  attendees?: string;
  topics?: string;
  materials_shared?: string;
  samples_distributed?: string;
  sentiment?: string;
  outcome?: string;
  summary?: string;
  followup_date?: string;
followup_time?: string;
}

const initialState: InteractionState = {};

const interactionSlice = createSlice({
  name: "interaction",

  initialState,

  reducers: {
    setInteraction(
      _state,
      action: PayloadAction<InteractionState>
    ) {
      return action.payload;
    },

    updateInteraction(
      state,
      action: PayloadAction<Partial<InteractionState>>
    ) {
      Object.assign(state, action.payload);
    },

    clearInteraction() {
      return {};
    },
  },
});

export const {
  setInteraction,
  updateInteraction,
  clearInteraction,
} = interactionSlice.actions;

export default interactionSlice.reducer;