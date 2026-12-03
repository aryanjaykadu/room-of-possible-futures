import {scenariosIndex} from "Leaf.lspkg/Scenarios/decorator/ScenarioIndexDecorator"
import {ScenarioMetadata} from "Leaf.lspkg/Scenarios/scenario/ScenarioMetadata"
import {CalmReflectionScenario} from "./CalmReflectionScenario"
import {ConnectionReflectionScenario} from "./ConnectionReflectionScenario"
import {CuriosityReflectionScenario} from "./CuriosityReflectionScenario"
import {NoPersistenceScenario} from "./NoPersistenceScenario"
import {ReleaseLightScenario} from "./ReleaseLightScenario"
import {ResetToWelcomeScenario} from "./ResetToWelcomeScenario"
import {WelcomeStateScenario} from "./WelcomeStateScenario"

@component
export class LeafIndex extends BaseScriptComponent {
  @scenariosIndex
  static scenariosIndex: ScenarioMetadata[] = [
    {id: "room-of-possible-futures-welcome", typename: WelcomeStateScenario.getTypeName()},
    {id: "room-of-possible-futures-calm", typename: CalmReflectionScenario.getTypeName()},
    {id: "room-of-possible-futures-connection", typename: ConnectionReflectionScenario.getTypeName()},
    {id: "room-of-possible-futures-curiosity", typename: CuriosityReflectionScenario.getTypeName()},
    {id: "room-of-possible-futures-reset", typename: ResetToWelcomeScenario.getTypeName()},
    {id: "room-of-possible-futures-no-persistence", typename: NoPersistenceScenario.getTypeName()},
    {id: "room-of-possible-futures-release-light", typename: ReleaseLightScenario.getTypeName()}
  ]
}
