# Google Maps User Experience Survey

Product Analytics (SEZG510), Group Project 1, Group 2, BITS Pilani WILP.

We surveyed Google Maps users and analysed the responses with the statistical techniques from Sessions 3 and 4 of the course. This repository holds the anonymised responses, the analysis notebook and the results.

## Repository layout

| Path | Contents |
|---|---|
| `data/google_maps_survey_responses_anonymised.csv` | 82 raw form responses, anonymised (see below) |
| `analysis/GoogleMaps_Survey_Analysis.ipynb` | Data preparation and full analysis (runs in Colab or Jupyter) |
| `results/analysis_summary.csv` | Every test with its statistic, p-value, n and effect size |
| `results/cleaned_data_anonymised.csv` | Cleaned, coded dataset produced by the notebook |
| `results/charts/` | The 8 charts used in the presentation |
| `form/create-google-form.gs` | Apps Script that builds the 14-question Google Form |

## Anonymisation

The published file is the raw form export with these changes only:

- Email addresses and submission timestamps removed.
- Rows shuffled, and each respondent given a random ID (`R01` to `R82`).

Every answer, including free-text suggestions, is otherwise unchanged. The free-text answers were checked and contain no names or contact details.

## Survey

- 14 questions in 4 sections: screening, usage, experience and features, overall rating and profile. Q1 screens out people who have not used Google Maps in the last 3 months.
- Collected 11 to 18 December 2026 from 82 distinct respondents, with one response per verified account.
- Scales: 5-point accuracy and agreement scales, a 5-point satisfaction scale, a 5-point likelihood-to-continue scale and a 0 to 10 recommendation (NPS) scale. "Not applicable" options are coded as missing, never 0.

## Research questions and techniques

| | What we want to understand | Technique |
|---|---|---|
| RQ1 | Which aspects drive satisfaction, retention and recommendation? | Cronbach's alpha, Spearman correlation, multiple regression |
| RQ2 | Is ETA accuracy rated differently in the city, on highways and in small towns? | Friedman test, Wilcoxon signed-rank post-hoc (Bonferroni) |
| RQ3 | Do satisfaction and loyalty differ by travel mode and hours of use? | Kruskal-Wallis H test, Spearman correlation |
| RQ4 | Which features are used, ignored or unknown, and does this differ by age? | Frequency tables, chi-square test of independence |
| RQ5 | Do incorrect routes reduce loyalty and intent to keep using? | Mann-Whitney U test |
| Loyalty | How likely are users to recommend Google Maps? | Net Promoter Score with bootstrap 95% CI |

## Key results (n = 82)

- **Loyalty:** 85% satisfied and 85% likely to continue. NPS is **+45** (95% CI +28 to +61).
- **RQ1:** The four attribute ratings are reliable (alpha = 0.92). Easy-to-follow directions (rho = 0.38) and ease of use while travelling (rho = 0.37) are most linked to recommendation. Traffic accuracy relates only to satisfaction, and opening-hours accuracy to nothing.
- **RQ2:** ETA ratings do not differ significantly by setting (Friedman chi2 = 4.91, p = 0.086). Small towns score lowest (2.98 vs 3.17 city, 3.28 highway).
- **RQ3:** Travel mode matters. Car users score higher than two-wheeler and other users on satisfaction (p = .046), recommendation (p = .032) and intent to continue (p = .022). Hours of use do not (rho = -0.04).
- **RQ4:** Location sharing (68%) and Street View (66%) are the most used features. Offline maps (38%) and Live View (35%) are mostly known but unused, and 26% have never heard of Live View. Adoption does not differ by age.
- **RQ5:** 68% had at least one wrong route in 3 months. Those with none score higher on intent to continue (4.65 vs 4.24, p = .006), satisfaction (p = .025) and recommendation (9.1 vs 8.2, p = .036).

All figures are in `results/analysis_summary.csv`.

## Running the analysis

Open the notebook in Google Colab, or run it locally:

```bash
pip install -r requirements.txt
jupyter notebook analysis/GoogleMaps_Survey_Analysis.ipynb
```

When run from the repository root the notebook reads the CSV in `data/`. Elsewhere, such as in Colab, it downloads the CSV from this repository. Charts and summary tables are written to the working directory.
