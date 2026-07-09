import { Box, Container, Typography } from "@mui/material";
import Grid from "@mui/material/Grid2";

import InteractionForm from "../components/form/InteractionForm";
import ChatPanel from "../components/chat/ChatPanel";

export default function MainScreen() {
  return (
    <Box
      sx={{
        height: "100vh",
        backgroundColor: "#F5F7FB",
        overflow: "hidden",
        py: 3,
      }}
    >
      <Container
        maxWidth="xl"
        sx={{
          height: "100%",
        }}
      >
        <Typography
          variant="h4"
          fontWeight={700}
          mb={3}
        >
          Log HCP Interaction
        </Typography>

        <Grid
          container
          spacing={3}
          sx={{
            height: "calc(100% - 70px)",
          }}
        >
          <Grid
            size={{
              xs: 12,
              md: 5,
            }}
            sx={{
              height: "100%",
            }}
          >
            <InteractionForm />
          </Grid>

          <Grid
            size={{
              xs: 12,
              md: 7,
            }}
            sx={{
              height: "100%",
            }}
          >
            <ChatPanel />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}