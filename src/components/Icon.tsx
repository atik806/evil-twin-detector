import {
  mdiAccessPoint,
  mdiAlert,
  mdiAlertOutline,
  mdiAndroid,
  mdiBookOpenVariant,
  mdiBroom,
  mdiBugOutline,
  mdiCellphoneArrowDown,
  mdiCheckBold,
  mdiChevronDown,
  mdiClipboardCheckOutline,
  mdiCompare,
  mdiDatabaseOutline,
  mdiDownload,
  mdiFactory,
  mdiFileOutline,
  mdiFlaskOutline,
  mdiGithub,
  mdiHelp,
  mdiIdentifier,
  mdiInformationOutline,
  mdiLifebuoy,
  mdiLockOutline,
  mdiMapMarkerOutline,
  mdiRadar,
  mdiRouterWireless,
  mdiShieldAlertOutline,
  mdiShieldCheck,
  mdiSignalCellular2,
  mdiSineWave,
  mdiTagOutline,
  mdiUpdate,
  mdiWeb,
  mdiWifi,
} from "@mdi/js";

/** Material Design Icons, the same set as in the app. Use these instead of emojis or typed symbols. */
const ICONS = {
  // Results
  good: mdiShieldCheck,
  bad: mdiAlert,
  unconfirmed: mdiShieldAlertOutline,
  unknown: mdiHelp,
  // The checks of Algorithm 1
  lock: mdiLockOutline,
  routerId: mdiIdentifier,
  maker: mdiFactory,
  channel: mdiAccessPoint,
  band: mdiSineWave,
  signal: mdiSignalCellular2,
  // Steps and pages
  android: mdiAndroid,
  book: mdiBookOpenVariant,
  bug: mdiBugOutline,
  check: mdiCheckBold,
  chevron: mdiChevronDown,
  clean: mdiBroom,
  compare: mdiCompare,
  decide: mdiClipboardCheckOutline,
  download: mdiDownload,
  file: mdiFileOutline,
  github: mdiGithub,
  help: mdiLifebuoy,
  info: mdiInformationOutline,
  install: mdiCellphoneArrowDown,
  internet: mdiWeb,
  location: mdiMapMarkerOutline,
  router: mdiRouterWireless,
  save: mdiDatabaseOutline,
  scan: mdiRadar,
  test: mdiFlaskOutline,
  update: mdiUpdate,
  version: mdiTagOutline,
  warning: mdiAlertOutline,
  wifi: mdiWifi,
} as const;

export type IconName = keyof typeof ICONS;

/** Always decoration: the text next to it says the same thing. */
export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg className={`icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={ICONS[name]} />
    </svg>
  );
}
