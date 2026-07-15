import { lazy, Suspense, useMemo, type ReactNode } from "react"
import { useNavigate } from "react-router-dom"
import { useIntl } from "react-intl"
import Slider from "react-slick"
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import { Box, Button } from "@mui/material"
import { SliderNextArrow, SliderPrevArrow } from "@/components/common/SliderArrow"
import Loader from "@/components/layout/Loader"
import { homeStyles, layoutStyles } from "@/components/layout/styles"

const ReactPlayer = lazy(() => import("react-player/lazy"))

const COMMUNITY_IMAGES = ["community1.webp", "community2.webp", "community3.webp"]
const SARANGBANG_IMAGES = ["sarangbang1.webp", "sarangbang2.webp", "sarangbang3.webp", "sarangbang4.webp"]
const SQUARE_CIRCLES = ["circle1", "circle2", "circle3", "circle4", "circle5", "circle6"] as const
const SPONSORS = [
  { src: "ccc_logo.svg", alt: "CCC" },
  { src: "jesus-film.webp", alt: "Jesus Film Project" },
  { src: "atomy.webp", alt: "Atomy" },
]

type SectionVariant = "odd" | "even" | "character" | "square"

interface HomeSectionProps {
  variant: SectionVariant
  titleId: string
  description: ReactNode
  children: ReactNode
}

/** 강조 문구 — contentDescription span 스타일(초록·bold) 적용 */
const Highlight = ({ children }: { children: ReactNode }) => (
  <Box component="span">{children}</Box>
)

const HomeSection = ({ variant, titleId, description, children }: HomeSectionProps) => {
  const { formatMessage } = useIntl()

  const boxSx = {
    odd: homeStyles.contentBoxOdd,
    even: homeStyles.contentBoxEven,
    character: homeStyles.contentBoxCharacter,
    square: homeStyles.contentBoxSquare,
  }[variant]

  return (
    <Box sx={boxSx}>
      <Box sx={homeStyles.contentTitle}>{formatMessage({ id: titleId })}</Box>
      <Box sx={homeStyles.contentDescription}>{description}</Box>
      {children}
    </Box>
  )
}

const Home = () => {
  const navigate = useNavigate()
  const { formatMessage } = useIntl()

  const communitySliderSetting = useMemo(
    () => ({
      infinite: true,
      dots: false,
      speed: 3000,
      slidesToShow: 1,
      centerMode: true,
      autoplay: true,
      autoplaySpeed: 3000,
      prevArrow: <SliderPrevArrow />,
      nextArrow: <SliderNextArrow />,
    }),
    [],
  )

  const sarangbangSliderSetting = useMemo(
    () => ({
      infinite: true,
      dots: false,
      speed: 1000,
      slidesToShow: 1,
      centerMode: true,
      autoplay: false,
      prevArrow: <SliderPrevArrow />,
      nextArrow: <SliderNextArrow />,
    }),
    [],
  )

  return (
    <Box sx={{ p: 0, m: 0, overflow: "hidden" }}>
      <Box sx={layoutStyles.container}>
        {/* 히어로 섹션 */}
        <Box sx={homeStyles.homeOpening}>
          <Box sx={homeStyles.homeContent}>
            <Box sx={homeStyles.homeLogo}>
              <Box component="img" src="/img/home-logo.webp" alt="C-ON logo" />
            </Box>
            <Box sx={homeStyles.homeTitle}>{formatMessage({ id: "home.catchphrase" })}</Box>
            <Box sx={homeStyles.homeDownloadButton}>
              <Button
                variant="contained"
                onClick={() => navigate("/download")}
                aria-label={formatMessage({ id: "home.download" })}
              >
                {formatMessage({ id: "home.download" })}
              </Button>
            </Box>
          </Box>
        </Box>

        {/* 캐릭터 — 1줄 일반 / 2줄: description2 강조 + description3 */}
        <HomeSection
          variant="character"
          titleId="home.character"
          description={
            <>
              <Box>{formatMessage({ id: "home.character.description1" })}</Box>
              <Box>
                <Highlight>{formatMessage({ id: "home.character.description2" })}</Highlight>
                {formatMessage({ id: "home.character.description3" })}
              </Box>
            </>
          }
        >
          <Box sx={homeStyles.contentSingleCharacter}>
            <Box component="img" src="/img/character.webp" alt="c-on signature character" />
          </Box>
        </HomeSection>

        {/* 광장 — 1줄: description1 강조 + description2 / 2줄 description3 */}
        <HomeSection
          variant="square"
          titleId="home.square"
          description={
            <>
              <Box>
                <Highlight>{formatMessage({ id: "home.square.description1" })}</Highlight>
                {formatMessage({ id: "home.square.description2" })}
              </Box>
              <Box>{formatMessage({ id: "home.square.description3" })}</Box>
            </>
          }
        >
          <Box sx={homeStyles.squareContentBallBox}>
            {SQUARE_CIRCLES.map(circle => (
              <Box key={circle} className={circle}>
                <Box>{formatMessage({ id: `home.square.${circle}` })}</Box>
              </Box>
            ))}
          </Box>
          <Box sx={homeStyles.playerBox}>
            <Suspense fallback={<Loader />}>
              <ReactPlayer url="/video/square.mp4" controls width="100%" height="100%" />
            </Suspense>
          </Box>
        </HomeSection>

        {/* 공동체 — description1 강조(+쉼표) / 2·3줄 일반 */}
        <HomeSection
          variant="odd"
          titleId="home.community"
          description={
            <>
              <Box>
                <Highlight>{formatMessage({ id: "home.community.description1" })}</Highlight>,
              </Box>
              <Box>{formatMessage({ id: "home.community.description2" })}</Box>
              <Box>{formatMessage({ id: "home.community.description3" })}</Box>
            </>
          }
        >
          <Box sx={{ ...homeStyles.contentSingle, ...homeStyles.communitySlider }}>
            <Slider {...communitySliderSetting}>
              {COMMUNITY_IMAGES.map(img => (
                <Box key={img}>
                  <img src={`/img/${img}`} alt="C-ON 공동체 플레이 장면" loading="lazy" />
                </Box>
              ))}
            </Slider>
          </Box>
        </HomeSection>

        {/* 파티플레이 — description1 전체 강조 / description2 일반 */}
        <HomeSection
          variant="even"
          titleId="home.partyplay"
          description={
            <>
              <Box>
                <Highlight>{formatMessage({ id: "home.partyplay.description1" })}</Highlight>
              </Box>
              <Box>{formatMessage({ id: "home.partyplay.description2" })}</Box>
            </>
          }
        >
          <Box sx={{ ...homeStyles.contentSingle, ...homeStyles.playerBox }}>
            <Suspense fallback={<Loader />}>
              <ReactPlayer url="/video/partyplay.mp4" controls width="100%" height="100%" />
            </Suspense>
          </Box>
        </HomeSection>

        {/* 사랑방 — description1 일반 / description2 전체 강조 */}
        <HomeSection
          variant="odd"
          titleId="home.sarangbang"
          description={
            <>
              <Box>{formatMessage({ id: "home.sarangbang.description1" })}</Box>
              <Box>
                <Highlight>{formatMessage({ id: "home.sarangbang.description2" })}</Highlight>
              </Box>
            </>
          }
        >
          <Box sx={{ ...homeStyles.contentSingle, ...homeStyles.sarangbangSlider }}>
            <Slider {...sarangbangSliderSetting}>
              {SARANGBANG_IMAGES.map(img => (
                <Box key={img}>
                  <img src={`/img/${img}`} alt="C-ON 사랑방 장면" loading="lazy" />
                </Box>
              ))}
            </Slider>
          </Box>
        </HomeSection>

        {/* 영화관 — description1 일반 / description2 전체 강조 */}
        <HomeSection
          variant="even"
          titleId="home.cinema"
          description={
            <>
              <Box>{formatMessage({ id: "home.cinema.description1" })}</Box>
              <Box>
                <Highlight>{formatMessage({ id: "home.cinema.description2" })}</Highlight>
              </Box>
            </>
          }
        >
          <Box sx={{ ...homeStyles.contentSingle, ...homeStyles.playerBox }}>
            <Suspense fallback={<Loader />}>
              <ReactPlayer url="/video/cinema.mp4" controls width="100%" height="100%" />
            </Suspense>
          </Box>
        </HomeSection>

        {/* 후원 */}
        <Box sx={homeStyles.sponsorBox}>
          <Box sx={homeStyles.sponsorTitle}>{formatMessage({ id: "home.donation" })}</Box>
          <Box sx={homeStyles.sponsorList}>
            {SPONSORS.map(({ src, alt }) => (
              <img key={src} src={`/img/${src}`} alt={alt} loading="lazy" />
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  )
}

export default Home
