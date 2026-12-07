import {Composition} from "remotion";
import {Test} from "./Test";
import {Key} from "./Keys";
import {Hook} from "./Hook";
import {Full} from "./Full";
import {Thumb} from "./Thumb";
import data from "./shots.json";
export const Root = () => (<>
  <Composition id="Test" component={Test} durationInFrames={60} fps={30} width={1920} height={1080} />
  <Composition id="Key" component={Key} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{k: "S1a"}} />
  <Composition id="Hook" component={Hook} durationInFrames={280} fps={30} width={1920} height={1080} />
  <Composition id="Thumb" component={Thumb} durationInFrames={1} fps={30} width={1920} height={1080} />
  <Composition id="Full" component={Full} durationInFrames={data.total} fps={30} width={1920} height={1080} />
</>);
