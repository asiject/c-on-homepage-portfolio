import {Link as RouterLink, useLocation} from "react-router-dom"
import type { LinkProps } from "@mui/material/Link"
import {useRecoilValue} from "recoil"

import Breadcrumbs from "@mui/material/Breadcrumbs"
import {Typography} from "@mui/material"
import Link from "@mui/material/Link"
import HomeIcon from "@mui/icons-material/Home"
import NavigateNextIcon from "@mui/icons-material/NavigateNext"

import {naviState} from "../../../../recoils/layout"
import secureStorage from "../../../../utils/SecureStorage"

type LinkRouterProps = LinkProps & { to: string }

const LinkRouter = (props: LinkRouterProps) => <Link {...props} component={RouterLink} />

export default function Navigation() {
  const location = useLocation()
  const naviNames = useRecoilValue(naviState)
  const pathnames = location.pathname.split("/").filter(x => x)
  return (
    <Breadcrumbs sx={{backgroundColor: "lightgray", display: "flex", height: "40px"}} separator={<NavigateNextIcon />}>
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1
        if (index < 2) {
          return
        } else if (index == 2) {
          return (
            <LinkRouter key={value} underline="none" color="gray" to={`/admin/${value}`}>
              <HomeIcon
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "5px",
                }}
              />
            </LinkRouter>
          )
        } else {
          const to = `/${pathnames.slice(0, index + 1).join("/")}`
          const name = naviNames[value] || secureStorage.getItem(value) || value
          return last ? (
            <Typography color="text.primary" key={to}>
              {String(name)}
            </Typography>
          ) : (
            <LinkRouter underline="none" color="black" to={to} key={to}>
              {String(name)}
            </LinkRouter>
          )
        }
      })}
    </Breadcrumbs>
  )
}
