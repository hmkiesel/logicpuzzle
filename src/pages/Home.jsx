import React, { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  Paper,
  styled,
  Box,
  ListItemButton,
  CircularProgress,
  Alert,
} from "@mui/material";

const GameListItem = styled(ListItem)(({ difficulty, theme }) => {
  let difficultyColor;
  switch (difficulty) {
    case "easy":
      difficultyColor = theme.palette.success.main;
      break;
    case "medium":
      difficultyColor = theme.palette.warning.main;
      break;
    case "hard":
      difficultyColor = theme.palette.error.main;
      break;
    default:
      difficultyColor = theme.palette.grey[300];
  }

  return {
    borderRadius: theme.shape.borderRadius,
    marginBottom: theme.spacing(2),
    backgroundColor: difficultyColor,
    color: theme.palette.getContrastText(difficultyColor),
    "&:hover": {
      backgroundColor: theme.darken(difficultyColor, 0.1),
    },
  };
});
const Home = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    fetch("/api/puzzles")
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setGames(data);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load puzzles. Please try again.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        p: 2,
      }}
    >
      <Typography
        sx={(theme) => ({ color: theme.palette.primary.text })}
        variant="h4"
        component="h1"
        gutterBottom
      >
        Select a Game
      </Typography>
      <Paper
        elevation={3}
        sx={{
          width: "100%",
          maxWidth: 400,
          padding: 2,
          flex: 1,
          backgroundColor: (theme) => theme.background.paper,
        }}
      >
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
            <CircularProgress />
          </Box>
        )}
        {error && <Alert severity="error">{error}</Alert>}
        <List>
          {games.map((game) => (
            <GameListItem
              component={RouterLink}
              to={`/game/${game.id}`}
              key={game.id}
              disablePadding
              difficulty={game.difficulty}
            >
              <ListItemButton>
                <ListItemText
                  primary={
                    game.description.substring(0, 30) +
                    (game.description.length > 30 ? "..." : "")
                  }
                  secondary={`difficulty: ${game.difficulty}`}
                  slotProps={{
                    secondary: {
                      sx: { color: (theme) => theme.palette.text.secondary },
                    },
                  }}
                />
              </ListItemButton>
            </GameListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
};

export default Home;
