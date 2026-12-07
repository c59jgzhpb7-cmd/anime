import {Composition} from "remotion";
import {Test} from "./Test";
import {Key} from "./Keys";
export const Root = () => (<>
  <Composition id="Test" component={Test} durationInFrames={60} fps={30} width={1920} height={1080} />
  <Composition id="Key" component={Key} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{k: "S1a"}} />
</>);
