// Cockpit configuration of each aircraft. Pilot's frame: metres from the design eye point, +x right, +y up,
// -z forward. Panel items are [kind, x, v (down from the panel's top edge), size...]; consoles list real
// sub-panels front to aft as 'NAME|control LABEL,...' with k knob, r rotary, t toggle, g guarded, b button.
// Fighters follow the arrangement of the real cockpit (which displays, where, stick and throttle type,
// seat, canopy frames); dimensions are approximate. Concept aircraft have their own designs.
const GULL = '#6c7376', BLACK = '#1f2224', CHAR = '#34393c';

export const LAYOUTS = {
  // Analog Eagle: round "steam gauges", radar scope upper left, TEWS upper right, twin engine dials, centre stick
  f15: {
    paint: GULL, panelPaint: '#666d70', hood: '#17191a', seat: { kind: 'aces', recline: .25, handle: 'side', cushion: '#4a4f3c' }, bows: [{ dz: .6, w: .055, t: .03 }, { dz: -.72, w: .08, t: .04 }], mirrors: 'bow',
    panel: { y: -.225, z: -.73, tilt: .2, half: [[.37, 0], [.425, .05], [.43, .3], [.2, .33], [.15, .46], [0, .46]] },
    hood2: { z0: -.645, w: .4, crown: .085, y: -.19 },
    screens: [['radar', -.245, .115, .115, .115, 5], ['nd', -.245, .275, .105, .105, 5], ['rwr', .205, .085, .08, .08, 0], ['caution', .345, .275, .1, .085, 0], ['ufc', 0, .05, .11, .058, 3]],
    gauges: [['asi', -.105, .12, .08], ['adi', 0, .155, .105], ['alt', .105, .12, .08], ['aoa', -.105, .215, .066], ['hsi', 0, .275, .105], ['vvi', .105, .215, .066], ['g', -.345, .06, .052], ['clock', .105, .293, .052], ['press', -.105, .293, .052],
      ['rpm0', .2, .175, .047], ['rpm1', .255, .175, .047], ['egt0', .2, .23, .047], ['egt1', .255, .23, .047], ['ff0', .2, .285, .047], ['ff1', .255, .285, .047], ['noz0', .315, .175, .04], ['noz1', .362, .175, .04], ['fuel', .345, .11, .066], ['hyd', -.06, .39, .048], ['oil0', 0, .39, .048], ['oil1', .06, .39, .048]],
    gear: [-.375, .2], ctl: [['g', -.34, .15, 'JETT'], ['t', -.375, .13, 'TAXI'], ['t', .4, .09, 'HOOK'], ['b', -.16, .02, 'FIRE L'], ['b', .16, .02, 'FIRE R'], ['b', -.12, .02, 'AAI'], ['b', .12, .02, 'AMAD']], label: [['ARMT', -.345, .022]],
    hud: { w: .27, h: .3, style: 'frame' }, throttle: { n: 2, style: 'f15' }, stick: 'centre',
    left: ['SENSOR CONTROL|k RADAR,k ELEV,t STBY,r RANGE', 'INTEGR COMM|k VHF,k UHF,t ANT,k TONE', 'CAS|t YAW,t ROLL,t PITCH,b BIT', 'FUEL|t WING,t CTR,g DUMP,t CFT', 'IFF|r MASTER,k CODE,t M-4', 'EXT LIGHTS|k FORM,k POS,t ANTI-COLL', 'GND PWR|t 1,t 2,t 3,t 4', 'ARMT SAFETY|g OVRD'],
    right: ['ENGINE|g L MASTER,g R MASTER,t L GEN,t R GEN', 'OXYGEN|t SUPPLY,t DILUTER,k FLOW', 'ECS|k TEMP,t AUTO,k AIR', 'ANTI-ICE|t W/SHLD,t PITOT,t ENG', 'NAV|r MODE,k LAT,k LONG', 'INT LIGHTS|k INSTR,k CONSOLE,k FLOOD', 'TEWS|t ICS,t RWR,t EWWS', 'COMPASS|r MODE,k SYNC'],
  },
  // Viper: 30° reclined seat, side stick, narrow panel with two MFDs, ICP/DED up front, centre pedestal between the knees
  f16: {
    paint: '#70777a', panelPaint: '#6a7174', hood: '#191b1c', seat: { kind: 'aces', recline: .5, handle: 'centre', cushion: '#3f4a3a' }, bows: [{ dz: -.62, w: .075, t: .04 }],
    panel: { y: -.225, z: -.72, tilt: .26, half: [[.31, 0], [.4, .07], [.42, .22], [.25, .27], [.125, .28], [.125, .5], [0, .5]] },
    hood2: { z0: -.645, w: .33, crown: .075, y: -.19 },
    screens: [['rwr', -.17, .045, .07, .07, 0], ['ded', .175, .045, .12, .05, 0], ['nd', -.195, .165, .112, .112, 5], ['eng', .195, .165, .112, .112, 5], ['ufc', 0, .05, .105, .075, 4], ['caution', .345, .2, .09, .075, 0]],
    gauges: [['asi', -.066, .155, .07], ['alt', .066, .155, .07], ['aoa', -.066, .23, .055], ['adi', 0, .292, .1], ['vvi', .066, .23, .055], ['hsi', 0, .4, .1], ['fuel', -.085, .455, .04], ['clock', .085, .455, .04], ['oil0', .315, .075, .045], ['noz0', .365, .105, .045], ['rpm0', .315, .128, .05], ['egt0', .37, .158, .05]],
    gear: [-.36, .17], ctl: [['g', -.315, .09, 'EMER JETT'], ['t', -.355, .1, 'HOOK'], ['t', -.3, .15, 'PARK BRK'], ['t', -.3, .2, 'LDG LT'], ['b', -.115, .1, 'MSTR CAUT'], ['b', .115, .1, 'ENG FIRE'], ['t', -.085, .37, 'MARK'], ['r', .085, .36, 'INSTR']], label: [['THREAT WARNING', -.17, .005], ['DATA ENTRY', .175, .012]],
    hud: { w: .28, h: .315, style: 'wide', index: true }, throttle: { n: 1, style: 'f16' }, stick: 'side',
    left: ['MANUAL TRIM|k ROLL,k YAW,k PITCH,t AP DISC', 'FUEL|g MASTER,t TANK INRT,r ENG FEED', 'FLT CONTROL|t DIGITAL,g ALT FLAPS,t LE FLAPS', 'AUX COMM|r CODE,k MODE,t M-4', 'EXT LIGHTING|k ANTI COLL,k FORM,t WING', 'EPU|g ON,g OFF', 'ELEC|t MAIN PWR,b CAUTION', 'ENG & JET START|t JFS,t CONT,g MAX PWR', 'AUDIO|k COMM 1,k COMM 2,k MSL'],
    right: ['SNSR PWR|t L HDPT,t R HDPT,t FCR,t RDR ALT', 'HUD|t SCALES,t FPM,t DED,t DEPR', 'INT LIGHTING|k PRIMARY,k FLOOD,k DED', 'AIR COND|k TEMP,r SOURCE', 'ZEROIZE|g OFP,t VOICE', 'AVIONICS PWR|t MMC,t MFD,t UFC,r INS', 'OXYGEN|t SUPPLY,t DILUTER,t EMER'],
  },
  // Super Hornet: two DDIs, touch-screen UFCD, big centre MPCD, EFD lower left, standby cluster lower right
  f18: {
    paint: '#747b7e', panelPaint: '#565d60', hood: '#191b1c', seat: { kind: 'mb', recline: .3, handle: 'loop', cushion: '#3c4330' }, bows: [{ dz: .58, w: .07, t: .035 }, { dz: -.75, w: .08, t: .04 }], mirrors: 'bow3',
    panel: { y: -.225, z: -.73, tilt: .22, half: [[.36, 0], [.425, .06], [.43, .29], [.25, .33], [.16, .36], [.14, .5], [0, .5]] },
    hood2: { z0: -.645, w: .4, crown: .08, y: -.19 },
    screens: [['fcs', -.215, .125, .13, .13, 5], ['eng', .215, .125, .13, .13, 5], ['ufc', 0, .085, .125, .105, 3], ['nd', 0, .27, .165, .165, 5], ['efd', -.2, .265, .09, .075, 2], ['caution', .37, .12, .08, .075, 0]],
    gauges: [['adi', .165, .262, .064], ['asi', .225, .245, .046], ['alt', .275, .245, .046], ['vvi', .225, .297, .046], ['rrpm', .275, .297, .046], ['press', -.06, .42, .05], ['clock', .06, .42, .05], ['hyd', 0, .42, .05]],
    gear: [-.375, .22], ctl: [['g', -.37, .1, 'EMER JETT'], ['b', -.13, .025, 'FIRE L'], ['b', .13, .025, 'FIRE R'], ['b', -.34, .03, 'MSTR CAUT'], ['b', .34, .03, 'APU FIRE'], ['t', -.33, .2, 'FLAPS'], ['t', -.33, .25, 'ANTI SKID'], ['t', .34, .2, 'HOOK'], ['t', .37, .255, 'WING FOLD'], ['r', -.3, .28, 'SELECT']], label: [['HUD', -.1, .16], ['ECM', .1, .16]],
    hud: { w: .275, h: .31, style: 'posts', index: true }, throttle: { n: 2, style: 'f18' }, stick: 'centre',
    left: ['EXT LIGHTS|k FORM,k POS,t STROBE', 'FUEL|t PROBE,t EXT TANKS,g DUMP,t INTR WING', 'FCS|b RESET,k RUD TRIM,g GAIN', 'APU|t APU,t ENG CRANK', 'COMM|k VOL 1,k VOL 2,r RELAY', 'OXYGEN|t OBOGS,k FLOW', 'MC / HYD ISOL|t MC,t HYD', 'GND PWR|t 1,t 2,t 3,t 4'],
    right: ['ELEC|t BATT,t L GEN,t R GEN', 'ECS|k CABIN,r BLEED AIR,t PRESS,t AV COOL', 'INTR LT|k CONSOLES,k INST,k FLOOD,t MODE', 'SNSR|t FLIR,t LTD,r INS,t RADAR', 'KY-58|r MODE,k FILL,k VOL', 'DEFOG|k HANDLE,t W/SHLD', 'CB PANEL|b FCS 1,b FCS 2,b HOOK,b LG'],
  },
  // Raptor: six LCDs around an 8-inch centre display, ICP, side stick, frameless canopy
  f22: {
    paint: CHAR, panelPaint: '#2b3033', hood: '#141617', seat: { kind: 'aces', recline: .3, handle: 'centre', cushion: '#3a3f36' }, bows: [{ dz: -.95, w: .09, t: .05 }],
    panel: { y: -.23, z: -.74, tilt: .24, half: [[.38, 0], [.45, .06], [.455, .3], [.27, .34], [.13, .36], [.12, .53], [0, .53]] },
    hood2: { z0: -.645, w: .43, crown: .09, y: -.19 },
    screens: [['ded', -.12, .05, .085, .062, 0], ['ded', .12, .05, .085, .062, 0], ['ufc', 0, .055, .1, .075, 3], ['nd', 0, .215, .2, .2, 5], ['fcs', -.235, .2, .16, .16, 5], ['eng', .235, .2, .16, .16, 5], ['pfd', 0, .425, .15, .15, 5]],
    gauges: [], gear: [-.39, .2], ctl: [['g', -.385, .09, 'EMER JETT'], ['t', -.4, .14, 'LDG LT'], ['b', -.21, .04, 'MSTR CAUT'], ['b', .21, .04, 'FIRE'], ['t', .39, .12, 'HOOK'], ['t', .39, .18, 'CABIN'], ['r', .39, .25, 'BRT']], label: [],
    hud: { w: .31, h: .315, style: 'wide' }, throttle: { n: 2, style: 'f22' }, stick: 'side',
    left: ['ENG START|g L ENG,g R ENG,t APU', 'FUEL|t DUMP,t AR DOOR,t XFER', 'FLCS|b RESET,k RUD TRIM,t TEST', 'EXT LIGHTS|k FORM,k POS,t STROBE', 'COMM|k VOL 1,k VOL 2,k ICS', 'OXYGEN|t OBOGS,k FLOW', 'MISSION|t DTU,b LOAD,b ZERO'],
    right: ['ELEC|t BATT,t GEN 1,t GEN 2', 'ECS|k TEMP,t DEFOG,t COOL', 'INT LIGHTS|k PANEL,k FLOOD,k DISP', 'CIP|b 1,b 2,t RESET', 'INERTIAL|r MODE,t ALIGN', 'ANTI-ICE|t ENG,t PITOT'],
  },
  // Lightning II: single 20 x 8 in panoramic touch display, no HUD (helmet display), standby display below, side stick
  f35: {
    paint: '#2c3134', panelPaint: BLACK, hood: '#121415', seat: { kind: 'mb', recline: .36, handle: 'loop', cushion: '#2f352d' }, bows: [{ dz: .42, w: .05, t: .035 }, { dz: -.7, w: .09, t: .05 }],
    panel: { y: -.235, z: -.74, tilt: .3, half: [[.4, 0], [.445, .05], [.445, .25], [.3, .3], [.13, .33], [.11, .48], [0, .48]] },
    hood2: { z0: -.645, w: .43, crown: .1, y: -.2 },
    screens: [['pcd', 0, .135, .56, .21, 0], ['pfd', 0, .33, .085, .085, 3]],
    gauges: [], gear: [-.39, .2], ctl: [['g', -.36, .2, 'JETT'], ['t', .36, .14, 'HOOK'], ['g', .4, .14, 'FIRE'], ['t', .38, .2, 'ICE'], ['b', -.09, .27, 'MSTR'], ['b', .09, .27, 'CAUT']], label: [],
    hud: null, throttle: { n: 1, style: 'f35' }, stick: 'side',
    left: ['ENGINE|g IPP,t BATT,t ENG', 'ELT / COMM|b EMER,k VOL', 'EXT LIGHTS|t LDG,t STROBE', 'OXYGEN|t OBOGS,t EMER', 'DATA|b PMD,t ERASE'],
    right: ['ELEC|t GEN 1,t GEN 2', 'ECS|k TEMP,t DEFOG', 'INT LIGHTS|k PANEL,k FLOOD', 'HMD|b ALIGN,t PWR', 'SEAT|t UP-DN,g ARM'],
  },
  // FALCON F-1 (concept): three equal portrait MFDs, centre stick, light tan-grey interior
  falcon: {
    paint: '#5f6764', panelPaint: '#3a4244', hood: '#181b1b', seat: { kind: 'mb', recline: .32, handle: 'loop', cushion: '#5a4a33' }, bows: [{ dz: .55, w: .06, t: .03 }, { dz: -.6, w: .07, t: .035 }],
    panel: { y: -.225, z: -.73, tilt: .24, half: [[.36, 0], [.42, .05], [.425, .25], [.28, .3], [.16, .3], [.12, .44], [0, .44]] },
    hood2: { z0: -.645, w: .39, crown: .08, y: -.19 },
    screens: [['nd', -.21, .145, .145, .18, 5], ['pfd', 0, .165, .145, .18, 5], ['eng', .21, .145, .145, .18, 5], ['ded', 0, .038, .15, .04, 0], ['caution', .37, .1, .075, .075, 0]],
    gauges: [['adi', -.045, .325, .07], ['alt', .045, .325, .07], ['asi', 0, .4, .06]], gear: [-.375, .17], ctl: [['g', -.36, .06, 'JETT'], ['b', -.11, .035, 'FIRE L'], ['b', .11, .035, 'FIRE R'], ['t', .36, .19, 'GEN L'], ['t', .395, .19, 'GEN R']], label: [],
    hud: { w: .27, h: .3, style: 'posts' }, throttle: { n: 2, style: 'f18' }, stick: 'centre',
    left: ['ENGINES|g START L,g START R,t XFEED', 'FUEL|t WING,t FUS,g DUMP', 'TRIM|k ROLL,k YAW,k PITCH', 'COMM|k V/UHF 1,k V/UHF 2', 'LIGHTS|k FORM,t STROBE,t LDG', 'STORES|t ARM,r SELECT'],
    right: ['ELEC|t BATT,t GEN 1,t GEN 2', 'CABIN|k TEMP,t PRESS', 'INT LIGHTS|k PANEL,k FLOOD', 'OXYGEN|t SUPPLY,k FLOW', 'NAV|r MODE,t ALIGN', 'HYD|t SYS A,t SYS B'],
  },
  // WASP V-2 (concept tilt-rotor): low panel for the view down, cyclic, thrust lever, nacelle control
  wasp: {
    paint: '#6b6857', panelPaint: '#2e3230', hood: '#1a1b19', seat: { kind: 'crash', recline: .2, handle: 'none', cushion: '#57513e' }, bows: [{ dz: .62, w: .05, t: .03 }, { dz: -.3, w: .06, t: .035 }],
    panel: { y: -.3, z: -.76, tilt: .28, half: [[.3, 0], [.34, .04], [.34, .22], [.14, .26], [.13, .42], [0, .42]] },
    hood2: { z0: -.68, w: .34, crown: .05, y: -.27 },
    screens: [['pfd', -.155, .12, .19, .155, 4], ['nd', .155, .12, .19, .155, 4], ['rotor', 0, .335, .13, .11, 3], ['caution', 0, .03, .09, .032, 0]],
    gauges: [['adi', 0, .095, .056], ['rrpm', 0, .16, .05], ['fuel', 0, .218, .05]], gear: [-.315, .16], ctl: [['r', -.1, .28, 'NACELLE'], ['t', .1, .28, 'ROTOR BRK'], ['b', -.11, .025, 'FIRE L'], ['b', .11, .025, 'FIRE R']], label: [],
    hud: { w: .27, h: .42, style: 'posts' }, throttle: { n: 1, style: 'lever' }, stick: 'cyclic',
    left: ['ENGINES|g ENG 1,g ENG 2,t XMSN', 'NACELLE|r MODE,g MANUAL', 'FUEL|t MAIN,t AUX,t XFER', 'LIGHTS|t LDG,t SEARCH,k FORM', 'COMM|k 1,k 2,r MODE'],
    right: ['ELEC|t BATT,t GEN 1,t GEN 2', 'HEATER|k TEMP,t FAN', 'INT LIGHTS|k PANEL,k FLOOD', 'HOIST|g ARM,t REEL', 'ICE|t ROTOR,t W/SHLD'],
  },
  // ATLAS C-4 (concept transport): two-crew flight deck, six displays, centre pedestal with four power levers, overhead panel, twin HUDs
  atlas: { deck: true, paint: '#6a7271', panelPaint: '#4c5557', hood: '#1b1e1f', cushion: '#4b5560',
    windows: { z: 13.9, panes: [{ a0: 2.5, a1: 30, y0: .55, y1: 1.42 }, { a0: -30, a1: -2.5, y0: .55, y1: 1.42 }, { a0: 34, a1: 62, y0: .6, y1: 1.42 }, { a0: -62, a1: -34, y0: .6, y1: 1.42 }, { a0: 66, a1: 96, y0: .66, y1: 1.38 }, { a0: -96, a1: -66, y0: .66, y1: 1.38 }] },
  },
};
