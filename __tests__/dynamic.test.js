import assert from "node:assert/strict";
import {
  getFlagModuleLoader,
  loadFlag,
  loadFlagImage,
  loadFlagModule,
  preloadFlag,
} from "../dist/dynamic.js";
import { installTestImage } from "./helpers/test-image.js";

const ImageCtor = installTestImage();

assert.equal(loadFlag, loadFlagImage);

const belgorodLoader = getFlagModuleLoader("belgorod");
assert.equal(typeof belgorodLoader, "function");
assert.equal(getFlagModuleLoader(" BELGOROD "), belgorodLoader);
assert.equal(getFlagModuleLoader("Белгород"), belgorodLoader);
assert.equal(getFlagModuleLoader("STARY_OSKOL"), getFlagModuleLoader("stary-oskol"));
assert.equal(getFlagModuleLoader("Staryy Oskol"), getFlagModuleLoader("stary-oskol"));
assert.equal(getFlagModuleLoader("unknown"), undefined);

assert.doesNotThrow(() => preloadFlag("belgorod"));
assert.doesNotThrow(() => preloadFlag("unknown"));

const belgorodModule = await loadFlagModule("Belgorod");
assert.equal(belgorodModule.default, belgorodModule.createImage);
assert.equal(typeof belgorodModule.createImage, "function");
assert.ok(belgorodModule.src.endsWith("/flags/belgorod.svg"));

const moduleImage = belgorodModule.createImage({ className: "module-image" });
assert.ok(moduleImage instanceof ImageCtor);
assert.equal(moduleImage.className, "module-image");
assert.ok(moduleImage.src.endsWith("/flags/belgorod.svg"));

const loadedImage = await loadFlagImage("BELGOROD", {
  alt: "Lazy Belgorod",
  className: "loaded-image",
});
assert.ok(loadedImage instanceof ImageCtor);
assert.equal(loadedImage.alt, "Lazy Belgorod");
assert.equal(loadedImage.className, "loaded-image");
assert.equal(loadedImage.loading, "lazy");
assert.equal(loadedImage.decoding, "async");
assert.ok(loadedImage.src.endsWith("/flags/belgorod.svg"));

const aliasImage = await loadFlag("Staryy Oskol", { alt: "Alias Stary Oskol" });
assert.ok(aliasImage instanceof ImageCtor);
assert.equal(aliasImage.alt, "Alias Stary Oskol");

await assert.rejects(
  () => loadFlagModule("unknown"),
  /Unknown Belgorod Oblast settlement: unknown/
);
await assert.rejects(
  () => loadFlagImage("unknown"),
  /Unknown Belgorod Oblast settlement: unknown/
);

const { settlements } = await import("../dist/index.js");
for (const {slug, code, nameRu} of settlements) {
  const mod = await loadFlagModule(code);
  assert.equal(mod, await loadFlagModule(nameRu));
  assert.ok(mod.src.endsWith("/flags/" + slug + ".svg"));
  assert.equal((await loadFlag(slug)).src, mod.src);
}
