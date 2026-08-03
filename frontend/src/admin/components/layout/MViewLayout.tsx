import React, { Fragment, useState } from "react"
import { useIsMobile } from "@/hooks/useResponsive"
import { useRecoilValue } from "recoil";
import { useIntl } from "react-intl";
import { useNavigate } from "react-router";

import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import {
  Checkbox,
  Dialog,
  Divider,
  List,
  ListItem,
  ListItemText,
  Slide,
} from "@mui/material";

import MobileLnb from "./MobileLnb";
import SubAppBar from "./SubAppBar";
import { titleState } from "../../recoils/layout";
import Navigation from "../pages/mobile/common/Navigation";
import NoData from "../pages/mobile/common/NoData";
import secureStorage from "../../utils/SecureStorage";
import ConfirmDialog, { openConfirm } from "../common/dialog/Confirm"

import type { MViewLayoutProps } from "@/admin/types"

const Transition = React.forwardRef<unknown, React.ComponentProps<typeof Slide>>(function Transition(props, ref) {
  return <Slide direction="left" ref={ref} {...props} />
})

export default function MViewLayout({
  children,
  onTooltips,
  offTooltips,
  selected,
  setSelected,
  navi,
  noList,
  list,
}: MViewLayoutProps) {
  const title = useRecoilValue(titleState)
  const isMobile = useIsMobile()
  const [open, setOpen] = useState(!isMobile)
  const [dialog, setDialog] = useState(true);
  const navigate = useNavigate();
  const { formatMessage } = useIntl();
  const titleId = secureStorage.getItem("menuTitle");
  const menuTitle = titleId ? formatMessage({ id: String(titleId) }) : undefined
  const [reload, setReload] = useState(false);

  const selectedItems = Array.isArray(selected) ? selected : selected ? [selected] : []

  const targetList = selectedItems.length > 0 ? onTooltips : offTooltips
  const iconList = targetList?.map((el) => {
    return (
      <Box
        key={el.title}
        sx={{ display: "flex", alignItems: "center", paddingLeft: "8px" }}
        onClick={el.click}
      >
        {el.icon}
      </Box>
    );
  });
  const handelBack = () => {
    if (
      location.pathname.endsWith("/edit") ||
      location.pathname.endsWith("/new")
    ) {
      openConfirm(setReload);
    } else {
      historyBack();
    }
  };
  const historyBack = () => {
    setDialog(false);
    setTimeout(() => {
      navigate(-1);
    }, 100);
  };

  const isSelected = (user: { id?: string | number }) =>
    selectedItems.find(u => u.id == user?.id) != undefined

  const handleClick = (_event: React.MouseEvent, user: { id?: string | number; primary?: string; secondary?: string; useyn?: string }) => {
    if (!setSelected) return
    const curSel = selectedItems.find(u => u.id == user?.id)
    if (curSel) {
      setSelected(selectedItems.filter(u => u.id != user?.id) as never)
    } else {
      setSelected([...selectedItems, user] as never)
    }
  }

  const dataList = list?.map((item) => {
    const isItemSelected = isSelected(item);
    const isDisabled = (item?.useyn || "Y") == "N";

    return (
      <Fragment key={item.id}>
        <ListItem
          button
          sx={{
            paddingLeft: "0",
            backgroundColor: isDisabled ? "#ccc!important" : "inherit",
          }}
          onClick={(e) => handleClick(e, item)}
        >
          <Checkbox
            checked={isItemSelected}
            sx={{ "& .MuiSvgIcon-root": { fontSize: 28 } }}
            color="primary"
          ></Checkbox>
          <ListItemText primary={item.primary} secondary={item.secondary} />
        </ListItem>
        <Divider />
      </Fragment>
    );
  });

  return (
    <Dialog
      fullScreen
      open={dialog}
      onClose={handelBack}
      TransitionComponent={Transition}
    >
      <Box>
        <CssBaseline />
        <MuiAppBar position="fixed">
          <Toolbar>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handelBack}
              sx={{ ...(open && { display: "none" }) }}
            >
              <ChevronLeftIcon />
            </IconButton>
            <Typography
              noWrap
              component="div"
              sx={{
                flexGrow: 1,
                paddingLeft: "0px",
                fontSize: 16,
                fontWeight: 600,
                letterSpacing: "-0.02em",
              }}
            >
              {menuTitle || title}
            </Typography>
            {iconList}
          </Toolbar>
          <SubAppBar>{navi && <Navigation />}</SubAppBar>
        </MuiAppBar>
        <MobileLnb open={open} setOpen={setOpen} />
        <Box component={"main"} sx={{ width: "100%" }}>
          <DrawerHeader navi={navi}>{null}</DrawerHeader>
          <Box
            sx={{
              "ul,li": {
                margin: 0,
                padding: 0,
              },
            }}
          >
            <List>{dataList}</List>
            {!noList && <NoData list={dataList} />}
            {children}
          </Box>
        </Box>
      </Box>
      <ConfirmDialog
        open={reload}
        setOpen={setReload}
        handleOK={historyBack}
        title={formatMessage({ id: "common.reload" })} //새로고침
        content={formatMessage({ id: "common.reload.question" })} //작성중인 내용이 있습니다. 빠져나가시겠습니까?
      />
    </Dialog>
  );
}

function DrawerHeader({ navi, children }: { navi?: boolean; children?: React.ReactNode }) {
  const styles = {
    header: {
      minHeight: navi ? "96px" : "56px",
    },
  };
  return <Box sx={styles.header}>{children}</Box>;
}
