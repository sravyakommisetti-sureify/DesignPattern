const cementMixture = (function () {
  let cement: number | undefined,
    water: number | undefined,
    sand: number | undefined;
  function addCement(ratio: number) {
    console.log("added cement ratio " + ratio);
    cement = ratio;
    return cementMixture;
  }
  function addWater(ratio: number) {
    console.log("added water ratio " + ratio);
    water = ratio;
    return cementMixture;
  }
  function addSand(ratio: number) {
    console.log("added sand ratio " + ratio);
    sand = ratio;
    return cementMixture;
  }
  function mix() {
    console.log("Cement mixture is completed with ratios", {
      cement,
      water,
      sand,
    });
  }

  return {
    addCement,
    addSand,
    addWater,
    mix,
  };
})();

cementMixture.addCement(1).addSand(2).addWater(3).mix();
