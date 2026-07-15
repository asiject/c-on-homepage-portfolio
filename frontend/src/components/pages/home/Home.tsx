import { lazy, Suspense, useMemo } from "react"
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

interface HomeSectionProps {
  variant: "odd" | "even" | "character" | "square"
  titleId: string
  descriptionIds: string[]
  children: React.ReactNode
}

const HomeSection = ({ variant, titleId, descriptionIds, children }: HomeSectionProps) => {
  const { formatMessage, messages } = useIntl()

  const boxSx = {
    odd: homeStyles.contentBoxOdd,
    even: homeStyles.contentBoxEven,
    character: homeStyles.contentBoxCharacter,
    square: homeStyles.contentBoxSquare,
  }[variant]

  // description2+3을 한 줄(하이라이트)로 합치는 섹션만 처리 (캐릭터/광장)
  // 사랑방·영화관 등 description3이 없으면 missing key 노출을 막음
  const description3Id = `${titleId}.description3`
  const shouldCombineDescription2And3 =
    Boolean(messages[description3Id]) && !descriptionIds.includes(description3Id)

  return (
    <Box sx={boxSx}>
      <Box sx={homeStyles.contentTitle}>{formatMessage({ id: titleId })}</Box>
      <Box sx={homeStyles.contentDescription}>
        {descriptionIds.map(id => {
          const isCombinedDescription2 = id.endsWith(".description2") && shouldCombineDescription2And3

          return (
            <Box key={id}>
              {isCombinedDescription2 ? (
                <>
                  <Box component="span">{formatMessage({ id: `${titleId}.description2` })}</Box>
                  {formatMessage({ id: description3Id })}
                </>
              ) : (
                formatMessage({ id })
              )}
            </Box>
          )
        })}
      </Box>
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

        {/* 캐릭터 */}
        <HomeSection variant="character" titleId="home.character" descriptionIds={["home.character.description1", "home.character.description2"]}>
          <Box sx={homeStyles.contentSingleCharacter}>
            <Box component="img" src="/img/character.webp" alt="c-on signature character" />
          </Box>
        </HomeSection>

        {/* 광장 */}
        <HomeSection variant="square" titleId="home.square" descriptionIds={["home.square.description1", "home.square.description2"]}>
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

        {/* 공동체 */}
        <HomeSection variant="odd" titleId="home.community" descriptionIds={["home.community.description1", "home.community.description2", "home.community.description3"]}>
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

        {/* 파티플레이 */}
        <HomeSection variant="even" titleId="home.partyplay" descriptionIds={["home.partyplay.description1", "home.partyplay.description2"]}>
          <Box sx={{ ...homeStyles.contentSingle, ...homeStyles.playerBox }}>
            <Suspense fallback={<Loader />}>
              <ReactPlayer url="/video/partyplay.mp4" controls width="100%" height="100%" />
            </Suspense>
          </Box>
        </HomeSection>

        {/* 사랑방 */}
        <HomeSection variant="odd" titleId="home.sarangbang" descriptionIds={["home.sarangbang.description1", "home.sarangbang.description2"]}>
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

        {/* 영화관 */}
        <HomeSection variant="even" titleId="home.cinema" descriptionIds={["home.cinema.description1", "home.cinema.description2"]}>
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
