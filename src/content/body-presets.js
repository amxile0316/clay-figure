// Shared by the launcher, body solver and character library. A fitted card
// can reuse a solver input while carrying its own editable contour settings.
import {animeFit} from './anime.js'
import petiteRaw from '../survey/petite.raw.json' with {type:'json'}

export const petite={
  id:'asian',name:'Petite',thumb:'./thumbs/bodies/petite.webp',
  fit:'petite',recommendedFill:'realistic',outfit:['sandShorts','sandTop'],
  sourceRaw:petiteRaw,whiteness:.70,skinBodyDefinition:10,
  detail:{
    length:-57,abdomen:-22,
    survey:{
      neckLift:.6,shoulderLevel:3,throatTop:.6,throatBase:6.6,neckChest:10.2,collarChest:9.4,
      napeTop:-2.6,napeMid:10.3,napeBase:10.2,neckBack:6.1,napeSlope:12.5,trapezius:11.6,shoulderBlade:3.4
    }
  }
}

const anime={
  ...petite,id:'anime',base:petite.id,name:'Anime',thumb:'./thumbs/bodies/anime.webp',
  recommendedFill:'anime',face:'anime',drawingFit:true,
  detail:{
    ...petite.detail,survey:{...petite.detail.survey,...animeFit.survey},
    proportions:animeFit.proportions,localContours:animeFit.localContours
  },
  pose:animeFit.pose,angles:animeFit.angles,digits:animeFit.digits,
  outfit:['boots','choker','crossChain','plaidDress'],
  hair:{
    packageId:'shadow-blonde',color:'#ebd5c0',
    groom:{cut:'waves',density:16000,width:62,frizz:6,gloss:36,roots:41,tips:4,
      rootColor:'#211b17',rootLength:17,rootFeather:22}
  }
}

// Editable tape inputs in cm and three semantic controls. The fitter derives
// the body locally. Opening the card leaves all of the targets unpinned.
export const evan={
  id:'evan',name:'Evan',thumb:'./thumbs/bodies/evan.webp',recommendedFill:'realistic',
  measurements:{0:181,1:104,4:86,7:100,10:40,17:34,21:40,27:-.12,28:-1.76,29:.58},
  face:'neutral',faceValues:{faceWidth:32,temples:16,browHeight:-25,browDepth:48,browArch:-22,
    eyeSize:-13,eyeDepth:-14,eyeOpen:-9,noseWidth:19,noseLength:24,noseDepth:15,bridge:29,
    cheekVolume:-18,cheekbone:21,jawWidth:52,jawHeight:-29,chinWidth:37,chinLength:21,chinDepth:21,
    mouthWidth:18,upperLip:-15,lowerLip:-13},
  hair:{color:'#332720',groom:{cut:'sidePart'}},outfit:[]
}

// East Asian female study on the Asian base. Hair, outfit and face proportions
// are chips on top of the Petite fit; the solver inputs stay the shared base.
const jade={
  ...petite,id:'jade',base:petite.id,name:'东亚女性 Jade',thumb:'./thumbs/bodies/jade.webp',
  recommendedFill:'realistic',outfit:['sweater','pleats'],
  detail:{
    ...petite.detail,
    survey:{...petite.detail.survey,shoulderLevel:2,trapezius:10.5,neckChest:9.8}
  },
  face:'neutral',
  faceValues:{
    faceWidth:16,forehead:6,temples:8,browHeight:-2,browArch:-6,browDepth:-8,
    eyeSize:-2,eyeSpace:6,eyeTilt:12,eyeOpen:-6,eyeHeight:2,
    bridge:-10,noseWidth:4,noseLength:-8,noseDepth:-4,tipAngle:4,
    cheekbone:24,cheekHeight:12,cheekVolume:22,
    mouthWidth:6,upperLip:-6,lowerLip:4,cornerLift:2,
    jawWidth:16,jawHeight:-4,chinWidth:18,chinLength:-6,chinDepth:2
  },
  hair:{color:'#1b1817',groom:{cut:'waves',density:16000,width:62,frizz:5,gloss:38,roots:41,tips:4,
    rootColor:'#14110f',rootLength:17,rootFeather:22}}
}

// East Asian male study with its own tape inputs, fitted from the same
// studio solver as Evan. Measurements are centimetres and semantic controls.
export const asianMale={
  id:'asianMale',name:'亚洲男性',thumb:'./thumbs/bodies/asian-male.webp',recommendedFill:'realistic',
  measurements:{0:172,1:96,4:79,7:93,10:37.5,17:31.5,21:38,27:-.10,28:-1.55,29:.55},
  face:'neutral',faceValues:{
    faceWidth:26,forehead:4,temples:12,browHeight:-20,browArch:-16,browDepth:32,
    eyeSize:-10,eyeSpace:4,eyeTilt:12,eyeOpen:-8,eyeDepth:-12,
    bridge:16,noseWidth:14,noseLength:18,noseDepth:12,tipAngle:2,
    cheekbone:26,cheekVolume:-6,jawWidth:42,jawHeight:-22,chinWidth:30,chinLength:14,chinDepth:16,
    mouthWidth:14,upperLip:-10,lowerLip:-10
  },
  hair:{color:'#141210',groom:{cut:'sidePart'}},outfit:[]
}

// Stylized white-mannequin presets follow the ball-jointed display figure
// proportion style: smaller head, long legs and a focused silhouette. They
// open bald and unclothed so the figure reads like a clay reference model.
const dollHourglass={
  ...petite,id:'dollHourglass',base:petite.id,name:'白模女性·沙漏',thumb:'./thumbs/bodies/doll-hourglass.webp',
  recommendedFill:'realistic',outfit:[],
  detail:{
    ...petite.detail,
    survey:{...petite.detail.survey,shoulderLevel:2,trapezius:10,throatTop:1.2,neckChest:10.6},
    proportions:{
      head:-8,headWidth:-5,neck:-14,shoulder:-5,shoulderY:-6,
      chestSide:4,chest:2,waist:-20,hip:16,pelvisY:38,kneeY:30,
      thigh:3,knee:-5,calf:-6,ankle:-7,foot:-2,
      ribDepth:2,waistDepth:-12,seatDepth:16,legDepth:8,shinDepth:2
    }
  },
  pose:'contrapposto',face:'neutral',
  faceValues:{
    faceWidth:14,forehead:4,temples:6,browHeight:0,browArch:-4,browDepth:-6,
    eyeSize:2,eyeSpace:6,eyeTilt:12,eyeOpen:-4,eyeHeight:2,
    bridge:-8,noseWidth:3,noseLength:-6,noseDepth:-4,tipAngle:2,
    cheekbone:26,cheekHeight:14,cheekVolume:24,
    mouthWidth:6,upperLip:-4,lowerLip:6,cornerLift:2,
    jawWidth:12,jawHeight:-4,chinWidth:14,chinLength:-8,chinDepth:2
  }
}

const dollSlim={
  ...petite,id:'dollSlim',base:petite.id,name:'白模女性·修长',thumb:'./thumbs/bodies/doll-slim.webp',
  recommendedFill:'realistic',outfit:[],
  detail:{
    ...petite.detail,
    survey:{...petite.detail.survey,shoulderLevel:1,trapezius:10,neckChest:10.2},
    proportions:{
      head:-10,headWidth:-7,neck:-8,shoulder:-3,shoulderY:-2,arm:8,
      upper:-8,lower:-6,hand:-2,chest:-4,waist:-14,hip:4,
      pelvisY:46,kneeY:38,thigh:-5,knee:-7,calf:-6,ankle:-8,foot:-2,
      ribDepth:-4,waistDepth:-8,seatDepth:4,legDepth:-4,shinDepth:2
    }
  },
  pose:'stride',face:'neutral',
  faceValues:{
    faceWidth:10,forehead:6,temples:4,browHeight:-2,browArch:-8,browDepth:-4,
    eyeSize:0,eyeSpace:8,eyeTilt:8,eyeOpen:-4,eyeHeight:4,
    bridge:-10,noseWidth:2,noseLength:-8,noseDepth:-4,tipAngle:4,
    cheekbone:22,cheekHeight:12,cheekVolume:10,
    mouthWidth:4,upperLip:-2,lowerLip:4,cornerLift:4,
    jawWidth:14,jawHeight:-6,chinWidth:12,chinLength:-10,chinDepth:0
  }
}

const dollAthletic={
  ...asianMale,id:'dollAthletic',base:asianMale.id,name:'白模男性·健硕',thumb:'./thumbs/bodies/doll-athletic.webp',
  recommendedFill:'realistic',outfit:[],
  detail:{
    proportions:{
      head:-6,headWidth:-4,neck:6,shoulder:14,shoulderY:4,underarm:8,
      chestSide:10,chest:14,waist:-18,hip:-6,pelvisY:30,kneeY:24,
      arm:4,upper:10,lower:8,hand:2,thigh:8,knee:0,calf:4,ankle:2,foot:2,
      ribDepth:14,waistDepth:-12,seatDepth:-6,legDepth:8,shinDepth:4
    }
  },
  pose:'contrapposto'
}

const dollMaleSlim={
  ...asianMale,id:'dollMaleSlim',base:asianMale.id,name:'白模男性·修长',thumb:'./thumbs/bodies/doll-male-slim.webp',
  recommendedFill:'realistic',outfit:[],
  detail:{
    proportions:{
      head:-8,headWidth:-5,neck:-6,shoulder:6,shoulderY:2,arm:10,
      upper:-8,lower:-6,hand:-2,chest:-2,waist:-10,hip:-8,
      pelvisY:42,kneeY:34,thigh:-8,knee:-8,calf:-9,ankle:-9,foot:-3,
      ribDepth:2,waistDepth:-6,seatDepth:-4,legDepth:-4,shinDepth:2
    }
  },
  pose:'relaxed',face:'neutral',
  faceValues:{
    faceWidth:22,forehead:8,temples:8,browHeight:-16,browArch:-14,browDepth:30,
    eyeSize:-6,eyeSpace:6,eyeTilt:8,eyeOpen:-6,eyeDepth:-10,
    bridge:14,noseWidth:12,noseLength:16,noseDepth:8,tipAngle:2,
    cheekbone:24,cheekVolume:-12,
    jawWidth:32,jawHeight:-16,chinWidth:24,chinLength:10,chinDepth:12,
    mouthWidth:12,upperLip:-8,lowerLip:-8
  }
}

export const builtInBodies=[petite,anime,evan,jade,asianMale,dollHourglass,dollSlim,dollAthletic,dollMaleSlim]
