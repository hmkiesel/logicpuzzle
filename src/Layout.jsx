import React from "react";
import { useNavigate, Outlet } from "react-router";
import { Home } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import { AppBar, Box, Button, IconButton, Paper, Toolbar } from "@mui/material";
import { useTheme } from "./theme/ThemeContext";
import "./App.css";

const Wrapper = styled("div", { name: "Game", slot: "wrapper" })((props) => ({
  background: props.theme.background.main,
  width: "100%",
  height: "100%",
  overflow: "auto",
  minWidth: "fit-content",
  color: props.theme.palette.getContrastText(props.theme.background.main),
}));

const Page = styled(Box, { name: "Game", slot: "page" })((props) => ({
  display: "flex",
  flexDirection: "row",
  minHeight: `calc(100% - ${props.theme.spacing(5)})`,
  width: "100%",
  minWidth: "fit-content",
  overflow: "scroll",
}));

const BackgroundPaper = styled(Paper, { name: "Game", slot: "background" })(
  ({ theme }) => ({
    display: "flex",
    flexDirection: "column",
    margin: theme.spacing(2),
    background: theme.palette.background.paper,
    minHeight: `calc(100% - ${theme.spacing(2).match(/\d+/) * 2}px)`,
    width: `calc(100% - ${theme.spacing(2).match(/\d+/) * 2}px)`,
    [theme.breakpoints.down("sm")]: {
      margin: 0,
      minHeight: "100%",
      width: "100%",
    },
  }),
);

const AppToolbar = styled(Toolbar, { name: "Game", slot: "toolbar" })(
  (props) => ({
    minHeight: `${props.theme.spacing(5)} !important`,
  }),
);

const Layout = () => {
  const ThemeState = useTheme();
  const navigate = useNavigate();

  return (
    <Wrapper>
      <AppBar position="static">
        <AppToolbar>
          <IconButton onClick={() => navigate("/")} color="inherit">
            <Home />
          </IconButton>
          <Button color="inherit" onClick={() => ThemeState.toggle()}>
            {ThemeState.dark ? "Light Mode" : "Dark Mode"}
          </Button>
        </AppToolbar>
      </AppBar>
      <Page>
        <BackgroundPaper>
          <Outlet />
        </BackgroundPaper>
      </Page>
    </Wrapper>
  );
};

export default Layout;
