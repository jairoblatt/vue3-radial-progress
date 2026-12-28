import { mount } from "@vue/test-utils";
import RadialProgress from "../RadialProgress.vue";

describe("RadialProgress.vue", () => {
  function mountFunction(options = {}) {
    return mount(RadialProgress, { ...options });
  }

  it("Uses the same explicit ID for the gradient and its stroke", () => {
    const wrapper = mountFunction({ props: { gradientId: "upload-progress" } });

    expect(wrapper.find("radialGradient").attributes("id")).toBe("upload-progress");
    expect(wrapper.findAll("circle")[1].attributes("stroke")).toBe("url('#upload-progress')");
    wrapper.unmount();
  });

  it("Should mount the component", () => {
    const wrapper = mountFunction();

    expect(wrapper.vm).toBeDefined();
    expect(wrapper.html()).toMatchSnapshot();
  });
});
