import Card from "../common/Card";
import SectionTitle from "../common/SectionTitle";

import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Chip from "@mui/material/Chip";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid2";

import { useAppSelector } from "../../store/hooks";

export default function InteractionForm() {
  const interaction = useAppSelector(
    (state) => state.interaction
  );

  const sentiment = interaction.sentiment ?? "";

  const getChipColor = () => {
    switch (sentiment.toLowerCase()) {
      case "positive":
        return "success";

      case "neutral":
        return "warning";

      case "negative":
        return "error";

      default:
        return "default";
    }
  };

  return (
    <Card>
      <SectionTitle title="Interaction Details" />

      <Stack
        spacing={2}
        sx={{
          flex: 1,
          overflowY: "auto",
          pr: 1,
        }}
      >
        {/* HCP Name + Interaction Type */}

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="HCP Name"
              value={interaction.doctor_name ?? ""}
              fullWidth
              disabled
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Interaction Type"
              value={interaction.interaction_type ?? ""}
              fullWidth
              disabled
            />
          </Grid>
        </Grid>

        {/* Date + Time */}

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Date"
              value={interaction.interaction_date ?? ""}
              fullWidth
              disabled
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Time"
              value={interaction.interaction_time ?? ""}
              fullWidth
              disabled
            />
          </Grid>
        </Grid>

        {/* Attendees */}

        <TextField
          label="Attendees"
          value={interaction.attendees ?? ""}
          fullWidth
          multiline
          rows={2}
          disabled
        />

        {/* Discussion */}

        <TextField
          label="Discussion Topics"
          value={interaction.topics ?? ""}
          fullWidth
          multiline
          rows={3}
          disabled
        />

        {/* Materials + Samples */}

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Materials Shared"
              value={interaction.materials_shared ?? ""}
              fullWidth
              disabled
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Samples Distributed"
              value={interaction.samples_distributed ?? ""}
              fullWidth
              disabled
            />
          </Grid>
        </Grid>

        {/* Sentiment */}

        <Box>
          <Typography
            fontWeight={600}
            mb={1}
          >
            Sentiment
          </Typography>

          <Chip
            label={sentiment || "Not Available"}
            color={getChipColor()}
            sx={{
              fontWeight: 600,
              fontSize: 14,
            }}
          />
        </Box>

        {/* Outcome */}

        <TextField
          label="Outcome"
          value={interaction.outcome ?? ""}
          fullWidth
          multiline
          rows={3}
          disabled
        />

        {/* Summary */}

        <TextField
          label="Summary"
          value={interaction.summary ?? ""}
          fullWidth
          multiline
          rows={3}
          disabled
        />

        {/* Follow-up */}

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Follow-up Date"
              value={interaction.followup_date ?? ""}
              fullWidth
              disabled
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              label="Follow-up Time"
              value={interaction.followup_time ?? ""}
              fullWidth
              disabled
            />
          </Grid>
        </Grid>
      </Stack>
    </Card>
  );
}