import courtGeometry from './courtGeometry';
import shootingStats from './shootingStats';
import rosterMath from './rosterMath';
import scoreboardAlgebra from './scoreboardAlgebra';
import draftDayData from './draftDayData';
import clockManagement from './clockManagement';
import sneakerShop from './sneakerShop';
import playoffBrackets from './playoffBrackets';

export const modules = [
  courtGeometry,
  shootingStats,
  rosterMath,
  scoreboardAlgebra,
  draftDayData,
  clockManagement,
  sneakerShop,
  playoffBrackets,
];

export function getModule(id) {
  return modules.find(m => m.id === id);
}
