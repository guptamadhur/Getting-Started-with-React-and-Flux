import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

test("Course store lifecycle", async (t) => {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => server.close());
  const { default: store } = await server.ssrLoadModule(
    "/src/stores/courseStore.js",
  );
  const { default: dispatcher } = await server.ssrLoadModule(
    "/src/appDispatcher.js",
  );
  const course = { id: 1, slug: "intro" };
  dispatcher.dispatch({ actionType: "CREATE_COURSE", course });
  assert.equal(store.getCourseBySlug("intro"), course);
  dispatcher.dispatch({
    actionType: "UPDATE_COURSE",
    course: { ...course, title: "Updated" },
  });
  assert.equal(store.getCourses()[0].title, "Updated");
  dispatcher.dispatch({ actionType: "DELETE_COURSE", id: "1" });
  assert.deepEqual(store.getCourses(), []);
});
