export const transformSubscriptions = (data) => {
  return data.map((platform) => {
    // Format Plans
    const formattedPlans = platform.plans.map((plan) => {
      const tiers = plan.tiers.map((tier) => ({
        type: tier.name.toLowerCase(), // monthly, quarterly, annually
        price: Number(tier.amount),
        duration: tier.name,
      }));

      return {
        planName: plan.name, // Basic, Mobile, Standard, Premium
        description: plan.description,
        tiers,
      };
    });

    // Build features based on plan name
    const featureMap = {};

    platform.plans.forEach((plan) => {
      plan.tiers.forEach((tier) => {
        tier.features.forEach((feature) => {
          if (!featureMap[feature.name]) {
            featureMap[feature.name] = {};
          }

          featureMap[feature.name][plan.name.toLowerCase()] =
            feature.included;
        });
      });
    });

    const features = Object.entries(featureMap).map(([name, values]) => ({
      name,
      values,
    }));

    return {
      id: platform.id,
      name: platform.name,
      logo: platform.logoUrl,
      plans: formattedPlans,
      features,
    };
  });
};
