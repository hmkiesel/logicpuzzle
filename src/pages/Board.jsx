import React, { useState, useMemo, useEffect, useRef } from "react";
import { useLoaderData } from "react-router";
import equal from "fast-deep-equal";
import { Check } from "@mui/icons-material";
import CloseIcon from "@mui/icons-material/Close";
import { styled } from "@mui/material/styles";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { CircularProgress } from "@mui/material";
import Drawer from "@mui/material/Drawer";
import Fade from "@mui/material/Fade";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import BoardSegment from "../components/BoardSegment";
import { SQUARE_STATUS, REGION } from "../components/constants";
import HintList from "../components/HintList";

const SnackbarAlert = styled(Alert, { name: "Board", slot: "alert" })(
  ({ theme, severity }) => ({
    position: "absolute",
    zIndex: theme.zIndex.snackbar,
    backgroundColor:
      severity === "success"
        ? theme.palette.success.background
        : theme.palette.error.background,
    color:
      severity === "success"
        ? theme.palette.success.main
        : theme.palette.error.main,
    margin: theme.spacing(2),
  }),
);

const GameGrid = styled("div", { name: "Board", slot: "gameGrid" })(
  ({ theme }) => ({
    margin: "10px",
    [theme.breakpoints.up("md")]: {
      margin: "30px",
    },
    display: "flex",
    justifySelf: "center",
    alignSelf: "center",
  }),
);

const MenuButton = styled(Button, { name: "Board", slot: "menuButton" })(
  ({ theme }) => ({
    color: theme.palette.primary.text,
  }),
);

// Mobile-only toggle button (hidden on 'md' screens and up)
const MobileMenuButton = styled(MenuButton, {
  name: "Board",
  slot: "mobileMenuButton",
})(({ theme }) => ({
  [theme.breakpoints.up("md")]: {
    display: "none",
  },
}));

// Desktop-only persistent container (hidden below 'md')
const DesktopSidebar = styled("div", { name: "Board", slot: "desktopOnly" })(
  ({ theme }) => ({
    flexShrink: 0,
    marginLeft: "50px",
    flex: "auto",
    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  }),
);

// Styled mobile slide-out Drawer
const MobileDrawer = styled(Drawer, { name: "Board", slot: "mobileDrawer" })(
  ({ theme }) => ({
    [theme.breakpoints.up("md")]: {
      display: "none",
    },
    "& .MuiDrawer-paper": {
      width: "fit-content",
      padding: theme.spacing(3),
      boxSizing: "border-box",
    },
  }),
);

const DrawerHeader = styled(Box, { name: "Board", slot: "drawerHeader" })(
  ({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    marginBottom: theme.spacing(2),
  }),
);

const HintsPaper = styled(Paper, { name: "Board", slot: "hintsPaper" })(
  (props) => ({
    padding: "15px",
    maxWidth: "500px",
    minWidth: "200px",
    height: "100%",
    flex: "auto",
    background: props.theme.background.paper,
    color: props.theme.palette.getContrastText(props.theme.background.paper),
  }),
);

const Label = styled("span", { name: "Board", slot: "label" })(
  ({ theme, position }) => ({
    color: theme.palette.getContrastText(theme.palette.background.paper),
    border: "none",
    float: "left",
    lineHeight: "34px",
    height: "34px",
    width: "34px",
    padding: 0,
    textAlign: "center",
    textWrap: "nowrap",
    ...(position === "top"
      ? {
          marginTop: "4px",
          textAlign: "left",
          height: "fit-content",
          [theme.breakpoints.down("sm")]: {
            lineHeight: "24px",
            width: "24px",
            fontSize: "0.8rem",
          },
        }
      : {
          marginRight: "4px",
          placeSelf: "flex-end",
          textAlign: "right",
          width: "fit-content",
          [theme.breakpoints.down("sm")]: {
            lineHeight: "24px",
            height: "24px",
            fontSize: "0.8rem",
          },
        }),
  }),
);

const Board = () => {
  const game = useLoaderData();

  const numCategories = game.categories.length;
  const regionWidth = game.categories[0].length;
  const regionSize = regionWidth ** 2;

  const getEmptySquares = () => {
    const emptySquares = new Map();
    for (let i = numCategories - 1; i >= 0; i--) {
      emptySquares.set(i, new Map());
      for (let j = 0; j < i; j++) {
        emptySquares.get(i).set(j, Array(regionSize).fill(SQUARE_STATUS.NONE));
      }
    }

    return emptySquares;
  };

  const [squares, setSquares] = useState(getEmptySquares());
  const [lastClickedSquare, setLastClickedSquare] = useState(0);
  const [lastClickedRegion, setLastClickedRegion] = useState(REGION.CENTER);
  const [prevSquares, setPrevSquares] = useState(getEmptySquares());
  const [status, setStatus] = useState("");
  const [hintsOpen, setHintsOpen] = useState(false);
  const [solveSaved, setSolveSaved] = useState(false);
  const mounted = useRef(false);

  const toggleHints = () => setHintsOpen((prev) => !prev);

  const solved = useMemo(() => {
    let solved = true;

    for (const i in game.answers) {
      const answer = game.answers[i];
      for (const j in answer) {
        for (const k in answer) {
          if (j === k) continue;
          const region = [Math.max(j, k), Math.min(j, k)];
          const row = game.categories[region[1]].indexOf(answer[region[1]]);
          const col = game.categories[region[0]].indexOf(answer[region[0]]);
          const index = row * regionWidth + col;
          if (
            squares.get(region[0]).get(region[1])[index] !== SQUARE_STATUS.YES
          ) {
            solved = false;
            break;
          }
        }
      }
    }
    return solved;
  }, [squares, game.answers]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (solved && !solveSaved) {
      fetch("/api/solve", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ puzzleId: game.id }),
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error(
              `Failed to save puzzle solve record for user: ${res.status}`,
            );
          }
          if (mounted.current) {
            setSolveSaved(true);
          }
        })
        .catch((error) => {
          if (mounted.current) {
            setStatus(error);
          }
        });
    }
  }, [solved, solveSaved]);

  const handleClick = (i, region) => {
    const regionSquares = [...squares.get(region[0]).get(region[1])];
    const prevRegionSquares = [...prevSquares.get(region[0]).get(region[1])];

    if (
      i === lastClickedSquare &&
      equal(region, lastClickedRegion) &&
      regionSquares[i] === SQUARE_STATUS.YES
    ) {
      prevRegionSquares[i] = (regionSquares[i] + 1) % 3;
      const newSquares = structuredClone(squares);
      newSquares.get(region[0]).set(region[1], prevRegionSquares);
      setSquares(newSquares);
      setStatus("");
      return;
    }

    regionSquares[i] = (regionSquares[i] + 1) % 3;

    if (regionSquares[i] === SQUARE_STATUS.YES) {
      let otherGreen = false;
      let startRow = Math.floor(i / regionWidth) * regionWidth;

      for (let k = startRow; k < startRow + regionWidth; k++) {
        if (k !== i && regionSquares[k] === SQUARE_STATUS.NONE) {
          regionSquares[k] = SQUARE_STATUS.NO;
        } else if (k !== i && regionSquares[k] === SQUARE_STATUS.YES) {
          otherGreen = true;
        }
      }

      if (!otherGreen) {
        let offset = i - startRow;
        for (let j = 0; j < regionWidth; j++) {
          let k = j * regionWidth + offset;
          if (k !== i && regionSquares[k] === SQUARE_STATUS.NONE) {
            regionSquares[k] = SQUARE_STATUS.NO;
          } else if (k !== i && regionSquares[k] === SQUARE_STATUS.YES) {
            otherGreen = true;
          }
        }
      }

      if (otherGreen) {
        let status =
          "only one square can be selected in each row/column. Unselect the previously selected square before setting a new one.";
        setStatus(status);
        return;
      }
    }
    const newSquares = structuredClone(squares);
    newSquares.get(region[0]).set(region[1], [...regionSquares]);
    setPrevSquares(structuredClone(squares));
    setSquares(newSquares);
    setLastClickedSquare(i);
    setLastClickedRegion(region);
    setStatus("");
  };

  const clearBoard = () => {
    setLastClickedSquare(null);
    setPrevSquares(structuredClone(squares));
    setSquares(getEmptySquares());
    setLastClickedRegion(null);
  };

  const undoBoard = () => {
    setSquares(structuredClone(prevSquares));
  };

  const renderTopLabels = () => {
    var labelList = [];
    labelList.push(<Label />);
    for (let i = numCategories - 1; i > 0; i--) {
      for (let j = 0; j < regionWidth; j++) {
        labelList.push(<Label position="top">{game.categories[i][j]}</Label>);
      }
    }

    return <div className="topLabels">{labelList}</div>;
  };

  const renderSideLabels = () => {
    var labelList = [];
    for (let i = 0; i < numCategories - 1; i++) {
      for (let j = 0; j < regionWidth; j++) {
        labelList.push(<Label position="side">{game.categories[i][j]}</Label>);
      }
    }

    return <div style={{ display: "grid" }}>{labelList}</div>;
  };

  const renderBoardSegments = () => {
    var segmentList = [];
    for (let i = numCategories - 1; i >= 0; i--) {
      const column = [];
      for (let j = 0; j < i; j++) {
        column.push(
          <BoardSegment
            region={[i, j]}
            squares={squares.get(i).get(j)}
            onClick={handleClick}
          />,
        );
      }
      segmentList.push(i === 0 ? column : <div>{column}</div>);
    }
    return segmentList;
  };

  const hints = useMemo(
    () => (
      <HintsPaper>
        <Typography>Hints:</Typography>
        <HintList list={game.hints} />
      </HintsPaper>
    ),
    [game.hints],
  );

  return (
    <>
      <Toolbar sx={{ justifyContent: "end" }}>
        <MenuButton onClick={clearBoard}>clear</MenuButton>
        <MenuButton onClick={undoBoard}>undo</MenuButton>
        <MobileMenuButton onClick={toggleHints} aria-label="open hints">
          Hints
        </MobileMenuButton>
      </Toolbar>
      <Fade in={solved} unmountOnExit>
        <SnackbarAlert severity="success">
          <Typography>Solution Correct!</Typography>
          <Box sx={{ display: "flex" }}>
            <Typography variant="body2" sx={{ marginRight: "5px" }}>
              {solveSaved ? "Saved" : "Saving"}
            </Typography>
            {solveSaved ? (
              <Check fontSize="small" />
            ) : (
              <CircularProgress size={20} color="inherit" />
            )}
          </Box>
        </SnackbarAlert>
      </Fade>
      <Fade in={Boolean(status?.length)} unmountOnExit>
        <SnackbarAlert
          severity="error"
          className="errorText"
          onClose={() => setStatus("")}
        >
          <Typography>{status}</Typography>
        </SnackbarAlert>
      </Fade>
      <GameGrid>
        <div>
          {renderTopLabels()}
          <div style={{ display: "flex" }}>
            {renderSideLabels()}
            {renderBoardSegments()}
          </div>
        </div>
        <DesktopSidebar>{hints}</DesktopSidebar>
        <MobileDrawer
          anchor="right"
          open={hintsOpen}
          onClose={toggleHints}
          ModalProps={{ keepMounted: true }} // Improves mobile open performance
        >
          <DrawerHeader>
            <IconButton
              onClick={toggleHints}
              aria-label="close menu"
              size="small"
            >
              <CloseIcon />
            </IconButton>
          </DrawerHeader>

          {hints}

          <Button
            variant="outlined"
            onClick={toggleHints}
            sx={{
              mt: "auto",
              width: "fit-content",
              alignSelf: "flex-end",
              marginTop: "10px",
            }}
          >
            Close
          </Button>
        </MobileDrawer>
      </GameGrid>
    </>
  );
};

export default Board;
