import type { CSSProperties } from 'react';
import type { PreviewVariant } from '../data/projects';
import styles from './ProjectPreview.module.css';

interface ProjectPreviewProps {
  variant: PreviewVariant;
}

/**
 * CSS-only interface placeholders used instead of fake screenshots or stock
 * imagery. They are decorative, hidden from assistive tech, and never contain
 * real project details.
 */
export function ProjectPreview({ variant }: ProjectPreviewProps) {
  switch (variant) {
    case 'dashboard':
      return <DashboardPreview />;
    case 'editor':
      return <EditorPreview />;
    case 'mobile':
      return <MobilePreview />;
    case 'system':
      return <SystemPreview />;
  }
}

/* -------------------------------------------------------------------------- */
/*  Featured — analytics dashboard placeholder                                */
/* -------------------------------------------------------------------------- */

const DASH_BARS = [
  { height: 42 },
  { height: 58 },
  { height: 48 },
  { height: 70 },
  { height: 60 },
  { height: 88, active: true },
  { height: 66 },
  { height: 94, active: true },
];

function DashboardPreview() {
  return (
    <div className={`${styles.preview} ${styles.dashboard}`} aria-hidden="true">
      <span className={styles.dashWatermark}>01</span>

      <div className={styles.dashWindow}>
        <div className={styles.windowBar}>
          <span className={styles.windowDots}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles.windowAddress}>
            <span className={styles.addressDot} />
            preview / workspace
          </span>
          <span className={styles.windowBarAction} />
        </div>

        <div className={styles.dashBody}>
          <div className={styles.dashSidebar}>
            <div className={styles.sideBrand}>
              <span className={styles.sideBrandMark} />
              <span className={styles.sideBrandLine} />
            </div>

            <div className={styles.sideNav}>
              <span className={`${styles.sideItem} ${styles.sideItemActive}`}>
                <span className={styles.sideIcon} />
                <span className={styles.sideText} />
              </span>
              <span className={styles.sideItem}>
                <span className={styles.sideIcon} />
                <span className={styles.sideText} />
              </span>
              <span className={styles.sideItem}>
                <span className={styles.sideIcon} />
                <span className={styles.sideTextShort} />
              </span>
              <span className={styles.sideItem}>
                <span className={styles.sideIcon} />
                <span className={styles.sideText} />
              </span>
            </div>

            <div className={styles.sideFoot}>
              <span className={styles.sideAvatar} />
              <span className={styles.sideFootText} />
            </div>
          </div>

          <div className={styles.dashMain}>
            <div className={styles.dashHeader}>
              <div className={styles.dashHeading}>
                <span className={styles.dashTitleBar} />
                <span className={styles.dashSubBar} />
              </div>
              <span className={styles.dashAction}>
                <span />
                <span />
              </span>
            </div>

            <div className={styles.dashMetrics}>
              <div className={`${styles.metric} ${styles.metricAccent}`}>
                <span className={styles.metricLabel} />
                <span className={styles.metricValue} />
                <span className={styles.metricTrend}>
                  <span />
                  <span />
                </span>
              </div>
              <div className={styles.metric}>
                <span className={styles.metricLabel} />
                <span className={styles.metricValue} />
                <span className={styles.metricTrend}>
                  <span />
                  <span />
                </span>
              </div>
              <div className={styles.metric}>
                <span className={styles.metricLabel} />
                <span className={styles.metricValue} />
                <span className={styles.metricTrend}>
                  <span />
                  <span />
                </span>
              </div>
            </div>

            <div className={styles.dashChartCard}>
              <div className={styles.chartHead}>
                <div>
                  <span className={styles.chartTitleBar} />
                  <span className={styles.chartSubBar} />
                </div>
                <span className={styles.chartLegend}>
                  <span />
                  <span />
                </span>
              </div>

              <div className={styles.chartPlot}>
                <div className={styles.chartGridLines}>
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <div className={styles.chartBars}>
                  {DASH_BARS.map((bar, index) => (
                    <span
                      key={index}
                      className={`${styles.chartBar} ${
                        bar.active ? styles.chartBarActive : ''
                      }`}
                      style={{ '--bar-height': `${bar.height}%` } as CSSProperties}
                    />
                  ))}
                </div>
              </div>

              <div className={styles.chartAxis}>
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.dashChip}>
        <span className={styles.dashChipDot} />
        <span>CSS PREVIEW</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Project 02 — code editor placeholder                                      */
/* -------------------------------------------------------------------------- */

type TokenTone = 'ink' | 'blue' | 'sky' | 'sand' | 'fog';

interface CodeToken {
  tone: TokenTone;
  width: number;
}

const CODE_LINES: Array<{ indent?: 1 | 2; tokens: CodeToken[] }> = [
  { tokens: [{ tone: 'blue', width: 18 }, { tone: 'ink', width: 26 }] },
  {
    indent: 1,
    tokens: [{ tone: 'fog', width: 11 }, { tone: 'blue', width: 28 }, { tone: 'ink', width: 14 }],
  },
  {
    indent: 1,
    tokens: [{ tone: 'blue', width: 12 }, { tone: 'ink', width: 22 }, { tone: 'sand', width: 26 }],
  },
  { indent: 2, tokens: [{ tone: 'fog', width: 10 }, { tone: 'sand', width: 30 }] },
  { indent: 1, tokens: [{ tone: 'sky', width: 16 }, { tone: 'ink', width: 24 }] },
  { tokens: [{ tone: 'fog', width: 9 }, { tone: 'ink', width: 20 }, { tone: 'sky', width: 16 }] },
  {
    indent: 1,
    tokens: [{ tone: 'blue', width: 22 }, { tone: 'sand', width: 18 }, { tone: 'fog', width: 12 }],
  },
];

const TOKEN_CLASS: Record<TokenTone, string> = {
  ink: styles.tokInk!,
  blue: styles.tokBlue!,
  sky: styles.tokSky!,
  sand: styles.tokSand!,
  fog: styles.tokFog!,
};

function EditorPreview() {
  return (
    <div className={`${styles.preview} ${styles.editor}`} aria-hidden="true">
      <span className={styles.editorGhost}>code</span>

      <div className={styles.codeWindow}>
        <div className={styles.windowBar}>
          <span className={styles.windowDots}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles.codeTab}>
            <span className={styles.codeTabDot} />
            hello.ts
          </span>
          <span className={styles.windowBarAction} />
        </div>

        <div className={styles.codeBody}>
          <div className={styles.codeGutter}>
            {CODE_LINES.map((_, index) => (
              <span key={index}>{index + 1}</span>
            ))}
          </div>
          <div className={styles.codeLines}>
            {CODE_LINES.map((line, lineIndex) => (
              <div
                key={lineIndex}
                className={`${styles.codeLine} ${
                  line.indent === 1
                    ? styles.codeLineIndent1
                    : line.indent === 2
                      ? styles.codeLineIndent2
                      : ''
                }`}
              >
                {line.tokens.map((token, tokenIndex) => (
                  <span
                    key={tokenIndex}
                    className={`${styles.token} ${TOKEN_CLASS[token.tone]}`}
                    style={{ width: `${token.width}%` }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.codeStatus}>
          <span className={styles.codeStatusDot} />
          <span className={styles.codeStatusLine} />
          <span className={styles.codeStatusLineShort} />
          <span className={styles.codeCaret} />
        </div>
      </div>

      <div className={styles.editorChip}>
        <span className={styles.editorChipMark}>TS</span>
        <span>UI / TYPES</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Project 03 — mobile app placeholder                                       */
/* -------------------------------------------------------------------------- */

function MobilePreview() {
  return (
    <div className={`${styles.preview} ${styles.mobile}`} aria-hidden="true">
      <span className={styles.mobileOrbA} />
      <span className={styles.mobileOrbB} />
      <span className={styles.mobileGhost}>app</span>

      <div className={styles.phone}>
        <div className={styles.phoneBezel}>
          <span className={styles.phoneIsland} />
          <div className={styles.phoneScreen}>
            <div className={styles.appBar}>
              <span className={styles.appAvatar} />
              <span className={styles.appBarText}>
                <span />
                <span />
              </span>
              <span className={styles.appMenu}>
                <span />
                <span />
              </span>
            </div>

            <div className={styles.appHero}>
              <span className={styles.appKicker} />
              <span className={styles.appHead} />
              <span className={styles.appHeadShort} />
              <span className={styles.appPill} />
            </div>

            <div className={styles.appCard}>
              <span className={styles.appCardOrb} />
              <span className={styles.appCardText}>
                <span />
                <span />
                <span />
              </span>
            </div>

            <div className={styles.appTiles}>
              <span className={styles.appTile}>
                <span />
                <span />
              </span>
              <span className={`${styles.appTile} ${styles.appTileAccent}`}>
                <span />
                <span />
              </span>
            </div>

            <div className={styles.appTabbar}>
              <span className={styles.appTabActive} />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.mobileChip}>
        <span className={styles.mobileChipIndex}>03</span>
        <span>MOBILE UI</span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Project 04 — design system placeholder                                    */
/* -------------------------------------------------------------------------- */

function SystemPreview() {
  return (
    <div className={`${styles.preview} ${styles.system}`} aria-hidden="true">
      <span className={styles.systemChip}>SYSTEM / TOKENS</span>

      <div className={styles.systemBoard}>
        <div className={styles.swatchRow}>
          <span className={`${styles.swatch} ${styles.swatchInk}`}>
            <span />
          </span>
          <span className={`${styles.swatch} ${styles.swatchBlue}`}>
            <span />
          </span>
          <span className={`${styles.swatch} ${styles.swatchMist}`}>
            <span />
          </span>
          <span className={`${styles.swatch} ${styles.swatchSand}`}>
            <span />
          </span>
        </div>

        <div className={styles.typeRow}>
          <span className={styles.typeGlyph}>Aa</span>
          <span className={styles.typeInfo}>
            <span className={styles.typeName}>
              <span />
              <span />
            </span>
            <span className={styles.typeBar} />
            <span className={styles.typeBarShort} />
          </span>
        </div>

        <div className={styles.tokenRow}>
          <span className={styles.token}>
            <span className={styles.tokenDot} />
            RADIUS 24
          </span>
          <span className={styles.token}>
            <span className={styles.tokenDot} />
            GRID 8
          </span>
        </div>

        <div className={styles.controls}>
          <span className={styles.controlSwitch}>
            <span />
          </span>
          <span className={styles.controlSlider}>
            <span />
          </span>
          <span className={styles.controlButton}>
            <span />
          </span>
        </div>
      </div>

      <span className={styles.systemSphere} />
    </div>
  );
}
