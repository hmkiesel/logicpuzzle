import React, { useState, useMemo } from "react";
import { useLoaderData } from "react-router";
import CloseIcon from "@mui/icons-material/Close";
import { styled } from "@mui/material/styles";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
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
  ({ theme }) => ({
    position: "absolute",
    zIndex: theme.zIndex.snackbar,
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
    ...(position === "top"
      ? {
          marginTop: "4px",
          textAlign: "left",
          height: "fit-content",
          [theme.breakpoints.down("sm")]: {
            lineHeight: "24px",
            width: "24px",
            fontSize: "0.9rem",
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

  const [squares, setSquares] = useState(Array(25).fill(SQUARE_STATUS.NONE));
  const [squaresLeft, setSquaresLeft] = useState(
    Array(game.size).fill(SQUARE_STATUS.NONE),
  );
  const [squaresBottom, setSquaresBottom] = useState(
    Array(game.size).fill(SQUARE_STATUS.NONE),
  );
  const [lastClickedSquare, setLastClickedSquare] = useState(0);
  const [lastClickedRegion, setLastClickedRegion] = useState(REGION.CENTER);
  const [prevSquares, setPrevSquares] = useState(
    Array(game.size).fill(SQUARE_STATUS.NONE),
  );
  const [prevSquaresLeft, setPrevSquaresLeft] = useState(
    Array(game.size).fill(SQUARE_STATUS.NONE),
  );
  const [prevSquaresBottom, setPrevSquaresBottom] = useState(
    Array(game.size).fill(SQUARE_STATUS.NONE),
  );
  const [status, setStatus] = useState("");
  const [hintsOpen, setHintsOpen] = useState(false);
  const toggleHints = () => setHintsOpen((prev) => !prev);

  const solved = useMemo(() => {
    let solved = true;

    for (let i = 0; i < game.answers.length; i++) {
      let answer = game.answers[i];
      if (
        squares[answer[0]] !== SQUARE_STATUS.YES ||
        (squaresLeft[answer[1]] !== SQUARE_STATUS.YES &&
          squaresBottom[answer[2]] !== SQUARE_STATUS.YES) ||
        (squaresLeft[answer[1]] === SQUARE_STATUS.YES &&
          squaresBottom[answer[2]] === SQUARE_STATUS.NO) ||
        (squaresLeft[answer[1]] === SQUARE_STATUS.NO &&
          squaresBottom[answer[2]] === SQUARE_STATUS.YES)
      ) {
        solved = false;
        break;
      }
    }
    return solved;
  }, [squares, squaresLeft, squaresBottom, game.answers]);

  const handleClick = (i, region) => {
    let regionSquares,
      prevRegionSquares = [];

    switch (region) {
      case REGION.CENTER:
        regionSquares = [...squares];
        prevRegionSquares = [...prevSquares];
        break;
      case REGION.LEFT:
        regionSquares = [...squaresLeft];
        prevRegionSquares = [...prevSquaresLeft];
        break;
      case REGION.BOTTOM:
        regionSquares = [...squaresBottom];
        prevRegionSquares = [...prevSquaresBottom];
        break;
      default:
        break;
    }

    if (
      i === lastClickedSquare &&
      region === lastClickedRegion &&
      regionSquares[i] === SQUARE_STATUS.YES
    ) {
      prevRegionSquares[i] = (regionSquares[i] + 1) % 3;
      switch (region) {
        case REGION.CENTER:
          setSquares(prevRegionSquares);
          break;
        case REGION.LEFT:
          setSquaresLeft(prevRegionSquares);
          break;
        case REGION.BOTTOM:
          setSquaresBottom(prevRegionSquares);
          break;
        default:
          break;
      }
      setStatus("");
      return;
    }
    const LastSquares = [...regionSquares];

    regionSquares[i] = (regionSquares[i] + 1) % 3;

    if (regionSquares[i] === SQUARE_STATUS.YES) {
      let otherGreen = false;
      let startRow = Math.floor(i / 5) * 5;

      for (let k = startRow; k < startRow + 5; k++) {
        if (k !== i && regionSquares[k] === SQUARE_STATUS.NONE) {
          regionSquares[k] = SQUARE_STATUS.NO;
        } else if (k !== i && regionSquares[k] === SQUARE_STATUS.YES) {
          otherGreen = true;
        }
      }

      if (!otherGreen) {
        let offset = i - startRow;
        for (let j = 0; j < 5; j++) {
          let k = j * 5 + offset;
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
    switch (region) {
      case REGION.CENTER:
        setSquares(regionSquares);
        setPrevSquares(LastSquares);
        break;
      case REGION.LEFT:
        setSquaresLeft(regionSquares);
        setPrevSquaresLeft(LastSquares);
        break;
      case REGION.BOTTOM:
        setSquaresBottom(regionSquares);
        setPrevSquaresBottom(LastSquares);
        break;
      default:
        break;
    }
    setLastClickedSquare(i);
    setLastClickedRegion(region);
    setStatus("");
  };

  const clearBoard = () => {
    setLastClickedRegion();
    setPrevSquares([...squares]);
    setPrevSquaresLeft([...squaresLeft]);
    setPrevSquaresBottom([...squaresBottom]);
    setSquares(Array(game.size).fill(SQUARE_STATUS.NONE));
    setSquaresBottom(Array(game.size).fill(SQUARE_STATUS.NONE));
    setSquaresLeft(Array(game.size).fill(SQUARE_STATUS.NONE));
    setLastClickedRegion(null);
  };

  const undoBoard = () => {
    switch (lastClickedRegion) {
      case REGION.CENTER:
        setSquares([...prevSquares]);
        break;
      case REGION.LEFT:
        setSquaresLeft([...prevSquaresLeft]);
        break;
      case REGION.BOTTOM:
        setSquaresBottom([...prevSquaresBottom]);
        break;
      default:
        setSquares([...prevSquares]);
        setSquaresLeft([...prevSquaresLeft]);
        setSquaresBottom([...prevSquaresBottom]);
    }
  };

  const renderTopLabels = () => {
    var labelList = [];
    labelList.push(<Label />);
    for (let i = 0; i < game.topLabels.length; i++) {
      labelList.push(<Label position="top">{game.topLabels[i]}</Label>);
    }

    return <div className="topLabels">{labelList}</div>;
  };

  const renderSideLabels = () => {
    var labelList = [];
    for (let i = 0; i < game.sideLabels.length; i++) {
      labelList.push(<Label position="side">{game.sideLabels[i]}</Label>);
    }

    return <div style={{ display: "grid" }}>{labelList}</div>;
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
      <Fade in={solved}>
        <SnackbarAlert className={"CorrectText"}>
          <Typography>"Solution Correct!</Typography>
        </SnackbarAlert>
      </Fade>
      <Fade in={status?.length} unmountOnExit>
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
            <div>
              <BoardSegment
                region={REGION.CENTER}
                squares={squares}
                onClick={handleClick}
              />
              <BoardSegment
                region={REGION.BOTTOM}
                squares={squaresBottom}
                onClick={handleClick}
              />
            </div>
            <BoardSegment
              region={REGION.LEFT}
              squares={squaresLeft}
              onClick={handleClick}
            />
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
