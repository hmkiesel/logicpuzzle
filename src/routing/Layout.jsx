import React from "react";
import { useNavigate, Outlet, useLocation } from "react-router";
import { Home } from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import {
  AppBar,
  Box,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Toolbar,
  Typography,
} from "@mui/material";
import { useTheme } from "../theme/ThemeContext";
import authClient from "../auth/authClient";
import "../App.css";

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
  const { data: session, isPending } = authClient.useSession();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSignOut = () => {
    authClient.signOut();
  };

  return (
    <Wrapper>
      <AppBar position="sticky">
        <AppToolbar>
          <IconButton onClick={() => navigate("/")} color="inherit">
            <Home />
          </IconButton>
          <Button color="inherit" onClick={() => ThemeState.toggle()}>
            {ThemeState.dark ? "Light Mode" : "Dark Mode"}
          </Button>
          <Box sx={{ flexGrow: 1 }} />
          <div>
            {isPending ? (
              <CircularProgress size={20} color="inherit" />
            ) : session ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Typography variant="body2">{session.user.name}</Typography>
                <Button
                  color="inherit"
                  variant="outlined"
                  size="small"
                  onClick={handleSignOut}
                >
                  Sign Out
                </Button>
              </Box>
            ) : (
              <Button
                color="inherit"
                onClick={() =>
                  navigate("/login", { state: { from: location } })
                }
              >
                Sign In
              </Button>
            )}
          </div>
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
