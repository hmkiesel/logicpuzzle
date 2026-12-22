import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link as RouterLink } from "react-router";
import CheckCircle from "@mui/icons-material/CheckCircle";
import {
  Typography,
  List,
  ListItem,
  ListItemText,
  Paper,
  Box,
  ListItemButton,
  CircularProgress,
  Alert,
  Backdrop,
  ListItemIcon,
  Tooltip,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { PuzzleDefinition } from "../../netlify/functions/types";
import FilterMenu, { FilterDef } from "../components/FilterMenu";
import { DIFFICULTY, SIZES } from "../components/constants";
import { Theme } from "../theme/Theme";

const GameListItem = styled(ListItem)<{ difficulty: DIFFICULTY }>(({
  difficulty,
  theme,
}) => {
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

const SIZE_OPTIONS = SIZES.map((size) => ({
  value: size,
  label: size.split("*").join("x"),
}));
const DIFFICULTY_OPTIONS = Object.values(DIFFICULTY).map((value) => ({
  value,
  label: value.charAt(0).toUpperCase() + value.slice(1),
}));

const Home = () => {
  const [games, setGames] = useState<PuzzleDefinition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState<DIFFICULTY[]>([]);
  const [sizeFilter, setSizeFilter] = useState<string[]>([]);
  const mounted = useRef(false);

  const filters: FilterDef<string>[] = useMemo(() => {
    return [
      {
        type: "difficulty",
        label: "Difficulty",
        value: difficultyFilter,
        onChange: (value: string[]) =>
          setDifficultyFilter(value as DIFFICULTY[]),
        options: DIFFICULTY_OPTIONS,
      },
      {
        type: "size",
        label: "Size",
        value: sizeFilter,
        onChange: (value: string[]) => setSizeFilter(value),
        options: SIZE_OPTIONS,
      },
    ];
  }, [difficultyFilter, sizeFilter]);

  const fetchPuzzles = () => {
    setLoading(true);
    const params = new URLSearchParams();
    params.append("difficulty", difficultyFilter.join(","));
    params.append("size", sizeFilter.join(","));

    fetch(`/api/puzzles?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (mounted.current) setGames(data);
      })
      .catch(() => {
        if (mounted.current)
          setError("Could not load puzzles. Please try again.");
      })
      .finally(() => {
        if (mounted.current) setLoading(false);
      });
  };

  useEffect(() => {
    mounted.current = true;
    fetchPuzzles();

    return () => {
      mounted.current = false;
    };
  }, []);

  const handleFilter = () => {
    fetchPuzzles();
  };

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
        sx={(theme: Theme) => ({ color: theme.palette.primary.text })}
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
          backgroundColor: (theme: Theme) => theme.background.paper,
        }}
      >
        <div style={{ justifySelf: "end" }}>
          <FilterMenu filters={filters} onClose={handleFilter} />
        </div>
        {loading && (
          <Backdrop
            sx={(theme) => ({
              color: "#fff",
              zIndex: theme.zIndex.drawer + 1,
            })}
            open={loading}
          >
            <CircularProgress color="inherit" />
          </Backdrop>
        )}
        {error && <Alert severity="error">{error}</Alert>}
        <List>
          {games.map((game) => (
            <GameListItem
              key={game.id}
              disablePadding
              difficulty={game.difficulty as DIFFICULTY}
            >
              <ListItemButton component={RouterLink} to={`/game/${game.id}`}>
                <ListItemIcon
                  sx={{
                    color: "inherit",
                    opacity: "0.45",
                  }}
                >
                  {game.solved ? (
                    <Tooltip title="Solved">
                      <CheckCircle />
                    </Tooltip>
                  ) : null}
                </ListItemIcon>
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
