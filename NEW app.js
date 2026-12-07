const form = document.getElementById("feedbackForm");
const status = document.getElementById("formStatus");
const submitButton = document.getElementById("submitButton");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  status.textContent = "";

  const config = window.UNSEEN_CONFIG || {};
  const url = config.SUPABASE_URL;
  const key = config.SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    status.textContent = "Supabase configuration is missing.";
    return;
  }

  if (!window.supabase?.createClient) {
    status.textContent = "Supabase library did not load.";
    return;
  }

  const client = window.supabase.createClient(url, key);
  const get = (id) =>
    document.getElementById(id)?.value.trim() || "";

  const scoreValue = get("comfort_score");

  const payload = {
    "Area": get("area"),
    "Time_of_travel": get("time_of_travel"),
    "Mode_of_transport": get("mode_of_transport") || null,
    "Lightning Condition": get("lighting_condition") || null,
    "public_presence": get("public_presence") || null,
    "comfort score": scoreValue ? Number(scoreValue) : null,
    "Environment concem": get("environmental_concerns") || null,
    "Behaviour_change": get("behaviour_change") || null,
    "Additional_comments": get("additional_comments") || null
  };

  submitButton.disabled = true;
  submitButton.textContent = "Submitting...";

  try {
    const { error } = await client
      .from("journey_feedback")
      .insert(payload);

    if (error) throw error;

    form.reset();
    status.textContent =
      "Thank you! Your feedback has been submitted successfully.";
    status.className = "form-message success";

  } catch (error) {
    console.error("UNSEEN submission error:", error);
    status.textContent =
      `Submission failed: ${error.message}`;
    status.className = "form-message error";

  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Submit feedback";
  }
});   