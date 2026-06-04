import Sidebar from "./components/Sidebar";
import CodeBlock from "./components/CodeBlock";
import TableWrapper from "./components/TableWrapper";

export default function Home() {
  return (
    <div className="wrapper">
      <Sidebar />

      <main className="main">
        {/* ===================== SECTION 1: INTRO ===================== */}
        <section className="section" id="intro">
          <div className="section-header">
            <span className="section-num">01</span>
            <h2 className="section-title">Introduction &amp; Setup</h2>
          </div>

          <p>
            Scikit-learn (sklearn) is the most widely used open-source Python library for machine learning. Built on top of NumPy, SciPy, and Matplotlib, it provides a clean, consistent API for classification, regression, clustering, dimensionality reduction, and model selection.
          </p>

          <div className="card-grid">
            <div className="card">
              <div className="card-title">🎯 Supervised Learning</div>
              <div className="card-desc">Models trained on labeled data — Linear Regression, SVM, Decision Trees, etc.</div>
            </div>
            <div className="card">
              <div className="card-title">🔍 Unsupervised Learning</div>
              <div className="card-desc">Finding patterns in unlabeled data — K-Means, PCA, DBSCAN, etc.</div>
            </div>
            <div className="card">
              <div className="card-title">⚙️ Preprocessing</div>
              <div className="card-desc">Scaling, encoding, imputation, and feature engineering tools.</div>
            </div>
            <div className="card">
              <div className="card-title">📊 Model Evaluation</div>
              <div className="card-desc">Cross-validation, scoring metrics, and hyperparameter tuning.</div>
            </div>
          </div>

          <h3>Installation</h3>
          <CodeBlock lang="BASH">{`<span class="cm"># pip</span>
pip install scikit-learn

<span class="cm"># conda</span>
conda install scikit-learn

<span class="cm"># check version</span>
<span class="imp">import</span> sklearn
<span class="fn">print</span>(sklearn.__version__)`}</CodeBlock>

          <h3>Core Imports (Cheat Sheet)</h3>
          <CodeBlock lang="PYTHON" desc="most commonly used imports">{`<span class="imp">from</span> sklearn <span class="imp">import</span> datasets

<span class="cm"># Preprocessing</span>
<span class="imp">from</span> sklearn.preprocessing <span class="imp">import</span> <span class="cls">StandardScaler</span>, <span class="cls">MinMaxScaler</span>, <span class="cls">LabelEncoder</span>, <span class="cls">OneHotEncoder</span>
<span class="imp">from</span> sklearn.impute <span class="imp">import</span> <span class="cls">SimpleImputer</span>

<span class="cm"># Model Selection</span>
<span class="imp">from</span> sklearn.model_selection <span class="imp">import</span> train_test_split, cross_val_score, GridSearchCV

<span class="cm"># Regression</span>
<span class="imp">from</span> sklearn.linear_model <span class="imp">import</span> <span class="cls">LinearRegression</span>, <span class="cls">LogisticRegression</span>, <span class="cls">Ridge</span>, <span class="cls">Lasso</span>

<span class="cm"># Classification / Tree models</span>
<span class="imp">from</span> sklearn.tree <span class="imp">import</span> <span class="cls">DecisionTreeClassifier</span>
<span class="imp">from</span> sklearn.ensemble <span class="imp">import</span> <span class="cls">RandomForestClassifier</span>, <span class="cls">GradientBoostingClassifier</span>
<span class="imp">from</span> sklearn.svm <span class="imp">import</span> <span class="cls">SVC</span>
<span class="imp">from</span> sklearn.neighbors <span class="imp">import</span> <span class="cls">KNeighborsClassifier</span>
<span class="imp">from</span> sklearn.naive_bayes <span class="imp">import</span> <span class="cls">GaussianNB</span>

<span class="cm"># Clustering</span>
<span class="imp">from</span> sklearn.cluster <span class="imp">import</span> <span class="cls">KMeans</span>, <span class="cls">DBSCAN</span>, <span class="cls">AgglomerativeClustering</span>

<span class="cm"># Dimensionality Reduction</span>
<span class="imp">from</span> sklearn.decomposition <span class="imp">import</span> <span class="cls">PCA</span>

<span class="cm"># Metrics</span>
<span class="imp">from</span> sklearn.metrics <span class="imp">import</span> accuracy_score, confusion_matrix, classification_report
<span class="imp">from</span> sklearn.metrics <span class="imp">import</span> mean_squared_error, r2_score

<span class="cm"># Pipeline</span>
<span class="imp">from</span> sklearn.pipeline <span class="imp">import</span> <span class="cls">Pipeline</span>`}</CodeBlock>
        </section>

        {/* ===================== SECTION 2: API ===================== */}
        <section className="section" id="api">
          <div className="section-header">
            <span className="section-num">02</span>
            <h2 className="section-title">The Estimator API</h2>
          </div>

          <p>Every sklearn model follows the same three-method API. This consistency is sklearn&apos;s biggest strength — learn it once, apply to any algorithm.</p>

          <CodeBlock lang="PYTHON" desc="universal sklearn workflow">{`<span class="cm"># Step 1: Import and instantiate</span>
<span class="imp">from</span> sklearn.linear_model <span class="imp">import</span> <span class="cls">LinearRegression</span>
model = <span class="cls">LinearRegression</span>()

<span class="cm"># Step 2: fit(X, y)  — TRAIN the model</span>
model.<span class="fn">fit</span>(X_train, y_train)

<span class="cm"># Step 3: predict(X) — USE the model</span>
y_pred = model.<span class="fn">predict</span>(X_test)

<span class="cm"># Step 4: score(X, y) — EVALUATE the model</span>
score = model.<span class="fn">score</span>(X_test, y_test)`}</CodeBlock>

          <TableWrapper>
            <table>
              <thead>
                <tr><th>Method</th><th>Purpose</th><th>Used By</th></tr>
              </thead>
              <tbody>
                <tr><td><code>fit(X, y)</code></td><td>Train the model on data</td><td>All estimators</td></tr>
                <tr><td><code>predict(X)</code></td><td>Generate predictions</td><td>Supervised models</td></tr>
                <tr><td><code>predict_proba(X)</code></td><td>Class probabilities</td><td>Classifiers</td></tr>
                <tr><td><code>transform(X)</code></td><td>Apply transformation</td><td>Preprocessors</td></tr>
                <tr><td><code>fit_transform(X)</code></td><td>Fit then transform</td><td>Preprocessors</td></tr>
                <tr><td><code>score(X, y)</code></td><td>Evaluate (R² or accuracy)</td><td>Most estimators</td></tr>
              </tbody>
            </table>
          </TableWrapper>

          <div className="info-box note">
            <strong>Rule of thumb:</strong> <code>fit()</code> is only called on training data. <code>transform()</code> / <code>predict()</code> on both train and test. Never fit on test data — that causes data leakage.
          </div>
        </section>

        {/* ===================== SECTION 3: DATASETS ===================== */}
        <section className="section" id="datasets">
          <div className="section-header">
            <span className="section-num">03</span>
            <h2 className="section-title">Built-in Datasets</h2>
          </div>
          <p>sklearn ships with several toy and real-world datasets for quick experimentation.</p>

          <CodeBlock lang="PYTHON" desc="loading datasets">{`<span class="imp">from</span> sklearn <span class="imp">import</span> datasets

<span class="cm"># Classification datasets</span>
iris = datasets.<span class="fn">load_iris</span>()              <span class="cm"># 150 samples, 4 features, 3 classes</span>
bc   = datasets.<span class="fn">load_breast_cancer</span>()     <span class="cm"># 569 samples, 30 features, 2 classes</span>
wine = datasets.<span class="fn">load_wine</span>()              <span class="cm"># 178 samples, 13 features, 3 classes</span>
digits = datasets.<span class="fn">load_digits</span>()          <span class="cm"># 8x8 handwritten digit images</span>

<span class="cm"># Regression datasets</span>
boston    = datasets.<span class="fn">fetch_california_housing</span>()   <span class="cm"># California housing prices</span>
diabetes  = datasets.<span class="fn">load_diabetes</span>()              <span class="cm"># 442 samples, 10 features</span>

<span class="cm"># Accessing data</span>
X = iris.<span class="attr">data</span>          <span class="cm"># Feature matrix (numpy array)</span>
y = iris.<span class="attr">target</span>        <span class="cm"># Target labels</span>
names = iris.<span class="attr">feature_names</span>
classes = iris.<span class="attr">target_names</span>

<span class="fn">print</span>(X.<span class="attr">shape</span>)   <span class="cm"># (150, 4)</span>
<span class="fn">print</span>(y.<span class="attr">shape</span>)   <span class="cm"># (150,)</span>

<span class="cm"># Generate synthetic data</span>
X, y = datasets.<span class="fn">make_classification</span>(n_samples=<span class="num">1000</span>, n_features=<span class="num">20</span>, n_informative=<span class="num">10</span>)
X, y = datasets.<span class="fn">make_regression</span>(n_samples=<span class="num">500</span>, n_features=<span class="num">5</span>, noise=<span class="num">0.1</span>)
X, y = datasets.<span class="fn">make_blobs</span>(n_samples=<span class="num">300</span>, centers=<span class="num">4</span>)  <span class="cm"># for clustering</span>`}</CodeBlock>

          <h3>Train / Test Split</h3>
          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.model_selection <span class="imp">import</span> train_test_split

X_train, X_test, y_train, y_test = <span class="fn">train_test_split</span>(
    X, y,
    test_size=<span class="num">0.2</span>,        <span class="cm"># 20% goes to test</span>
    random_state=<span class="num">42</span>,      <span class="cm"># reproducibility</span>
    stratify=y            <span class="cm"># preserve class proportions (classification)</span>
)

<span class="fn">print</span>(<span class="str">"Train:"</span>, X_train.<span class="attr">shape</span>)   <span class="cm"># (120, 4)</span>
<span class="fn">print</span>(<span class="str">"Test :"</span>, X_test.<span class="attr">shape</span>)    <span class="cm"># (30, 4)</span>`}</CodeBlock>
        </section>

        {/* ===================== SECTION 4: PREPROCESSING ===================== */}
        <section className="section" id="preprocessing">
          <div className="section-header">
            <span className="section-num">04</span>
            <h2 className="section-title">Data Preprocessing</h2>
          </div>

          <h3>Feature Scaling</h3>
          <p>Many ML algorithms (SVM, KNN, Neural Nets) are sensitive to feature scale. Always scale when using distance-based models.</p>
          <CodeBlock lang="PYTHON" desc="StandardScaler — zero mean, unit variance">{`<span class="imp">from</span> sklearn.preprocessing <span class="imp">import</span> <span class="cls">StandardScaler</span>, <span class="cls">MinMaxScaler</span>, <span class="cls">RobustScaler</span>

<span class="cm"># StandardScaler: z = (x - mean) / std  → mean=0, std=1</span>
scaler = <span class="cls">StandardScaler</span>()
X_train_s = scaler.<span class="fn">fit_transform</span>(X_train)   <span class="cm"># fit on train</span>
X_test_s  = scaler.<span class="fn">transform</span>(X_test)        <span class="cm"># transform only on test</span>

<span class="cm"># MinMaxScaler: x_scaled = (x - min) / (max - min) → [0, 1] range</span>
minmax = <span class="cls">MinMaxScaler</span>(feature_range=(<span class="num">0</span>, <span class="num">1</span>))
X_train_m = minmax.<span class="fn">fit_transform</span>(X_train)

<span class="cm"># RobustScaler: uses median & IQR — resistant to outliers</span>
robust = <span class="cls">RobustScaler</span>()
X_train_r = robust.<span class="fn">fit_transform</span>(X_train)`}</CodeBlock>

          <TableWrapper>
            <table>
              <thead>
                <tr><th>Scaler</th><th>Formula</th><th>Use When</th></tr>
              </thead>
              <tbody>
                <tr><td><code>StandardScaler</code></td><td>(x - μ) / σ</td><td>Most algorithms; assumes roughly normal dist</td></tr>
                <tr><td><code>MinMaxScaler</code></td><td>(x - min) / (max - min)</td><td>Neural networks; need [0,1] range</td></tr>
                <tr><td><code>RobustScaler</code></td><td>(x - median) / IQR</td><td>Data with outliers</td></tr>
                <tr><td><code>Normalizer</code></td><td>Scale each row to unit norm</td><td>Text/sparse data</td></tr>
              </tbody>
            </table>
          </TableWrapper>

          <h3>Encoding Categorical Variables</h3>
          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.preprocessing <span class="imp">import</span> <span class="cls">LabelEncoder</span>, <span class="cls">OrdinalEncoder</span>, <span class="cls">OneHotEncoder</span>
<span class="imp">import</span> numpy <span class="imp">as</span> np

<span class="cm"># LabelEncoder — integers for target labels (y)</span>
le = <span class="cls">LabelEncoder</span>()
y_enc = le.<span class="fn">fit_transform</span>([<span class="str">'cat'</span>, <span class="str">'dog'</span>, <span class="str">'cat'</span>, <span class="str">'bird'</span>])
<span class="cm"># [0, 1, 0, 2] (alphabetical order)</span>

<span class="cm"># OneHotEncoder — for nominal features in X (no ordinal relationship)</span>
ohe = <span class="cls">OneHotEncoder</span>(sparse_output=<span class="kw">False</span>)
X_cat = np.array([[<span class="str">'red'</span>], [<span class="str">'blue'</span>], [<span class="str">'red'</span>]])
X_enc = ohe.<span class="fn">fit_transform</span>(X_cat)
<span class="cm"># [[0,0,1], [1,0,0], [0,0,1]]  (blue, green, red columns)</span>

<span class="cm"># OrdinalEncoder — for ordinal features (size: small < medium < large)</span>
oe = <span class="cls">OrdinalEncoder</span>(categories=[[<span class="str">'small'</span>, <span class="str">'medium'</span>, <span class="str">'large'</span>]])
X_ord = oe.<span class="fn">fit_transform</span>([[<span class="str">'large'</span>], [<span class="str">'small'</span>], [<span class="str">'medium'</span>]])
<span class="cm"># [[2.], [0.], [1.]]</span>`}</CodeBlock>

          <h3>Handling Missing Values</h3>
          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.impute <span class="imp">import</span> <span class="cls">SimpleImputer</span>, <span class="cls">KNNImputer</span>
<span class="imp">import</span> numpy <span class="imp">as</span> np

X = np.array([[<span class="num">1</span>, <span class="num">2</span>], [np.nan, <span class="num">3</span>], [<span class="num">7</span>, <span class="num">6</span>], [<span class="num">4</span>, np.nan]])

<span class="cm"># Mean imputation (numerical)</span>
imp = <span class="cls">SimpleImputer</span>(strategy=<span class="str">'mean'</span>)   <span class="cm"># or 'median', 'most_frequent', 'constant'</span>
X_imp = imp.<span class="fn">fit_transform</span>(X)

<span class="cm"># KNN Imputation — uses K nearest neighbors</span>
knn_imp = <span class="cls">KNNImputer</span>(n_neighbors=<span class="num">2</span>)
X_knn = knn_imp.<span class="fn">fit_transform</span>(X)`}</CodeBlock>

          <h3>ColumnTransformer — Mixed Types</h3>
          <CodeBlock lang="PYTHON" desc="apply different transforms to different columns">{`<span class="imp">from</span> sklearn.compose <span class="imp">import</span> <span class="cls">ColumnTransformer</span>
<span class="imp">from</span> sklearn.preprocessing <span class="imp">import</span> <span class="cls">StandardScaler</span>, <span class="cls">OneHotEncoder</span>

numerical_features = [<span class="str">'age'</span>, <span class="str">'salary'</span>]
categorical_features = [<span class="str">'city'</span>, <span class="str">'department'</span>]

preprocessor = <span class="cls">ColumnTransformer</span>(transformers=[
    (<span class="str">'num'</span>, <span class="cls">StandardScaler</span>(), numerical_features),
    (<span class="str">'cat'</span>, <span class="cls">OneHotEncoder</span>(), categorical_features)
])

X_processed = preprocessor.<span class="fn">fit_transform</span>(df)`}</CodeBlock>
        </section>

        {/* ===================== SECTION 5: LINEAR REGRESSION ===================== */}
        <section className="section" id="linear-reg">
          <div className="section-header">
            <span className="section-num">05</span>
            <h2 className="section-title">Linear Regression</h2>
          </div>

          <p><strong>Theory:</strong> Fits a linear equation <code>y = w₀ + w₁x₁ + w₂x₂ + ... + wₙxₙ</code> that minimizes the sum of squared residuals (OLS). Assumes linear relationship, independence, homoscedasticity, and normal errors.</p>

          <CodeBlock lang="PYTHON" desc="simple linear regression">{`<span class="imp">from</span> sklearn.linear_model <span class="imp">import</span> <span class="cls">LinearRegression</span>
<span class="imp">from</span> sklearn.metrics <span class="imp">import</span> mean_squared_error, r2_score
<span class="imp">import</span> numpy <span class="imp">as</span> np

<span class="cm"># Load and split data</span>
<span class="imp">from</span> sklearn.datasets <span class="imp">import</span> fetch_california_housing
<span class="imp">from</span> sklearn.model_selection <span class="imp">import</span> train_test_split

data = fetch_california_housing()
X, y = data.data, data.target
X_train, X_test, y_train, y_test = <span class="fn">train_test_split</span>(X, y, test_size=<span class="num">0.2</span>, random_state=<span class="num">42</span>)

<span class="cm"># Train model</span>
lr = <span class="cls">LinearRegression</span>()
lr.<span class="fn">fit</span>(X_train, y_train)

<span class="cm"># Coefficients</span>
<span class="fn">print</span>(<span class="str">"Intercept (w0):"</span>, lr.<span class="attr">intercept_</span>)
<span class="fn">print</span>(<span class="str">"Coefficients  :"</span>, lr.<span class="attr">coef_</span>)

<span class="cm"># Evaluate</span>
y_pred = lr.<span class="fn">predict</span>(X_test)
mse  = <span class="fn">mean_squared_error</span>(y_test, y_pred)
rmse = np.<span class="fn">sqrt</span>(mse)
r2   = <span class="fn">r2_score</span>(y_test, y_pred)

<span class="fn">print</span>(<span class="str">f"RMSE: {rmse:.4f}"</span>)
<span class="fn">print</span>(<span class="str">f"R²  : {r2:.4f}"</span>)   <span class="cm"># 1.0 = perfect, 0 = mean-only, <0 = worse than mean</span>`}</CodeBlock>

          <h3>Regularized Regression</h3>
          <CodeBlock lang="PYTHON" desc="Ridge, Lasso, ElasticNet">{`<span class="imp">from</span> sklearn.linear_model <span class="imp">import</span> <span class="cls">Ridge</span>, <span class="cls">Lasso</span>, <span class="cls">ElasticNet</span>

<span class="cm"># Ridge (L2): penalizes large coefficients, keeps all features</span>
ridge = <span class="cls">Ridge</span>(alpha=<span class="num">1.0</span>)       <span class="cm"># higher alpha = more regularization</span>
ridge.<span class="fn">fit</span>(X_train, y_train)

<span class="cm"># Lasso (L1): can shrink coefficients to 0 (feature selection!)</span>
lasso = <span class="cls">Lasso</span>(alpha=<span class="num">0.1</span>)
lasso.<span class="fn">fit</span>(X_train, y_train)

<span class="cm"># ElasticNet: combines L1 + L2</span>
en = <span class="cls">ElasticNet</span>(alpha=<span class="num">0.1</span>, l1_ratio=<span class="num">0.5</span>)  <span class="cm"># l1_ratio: 0=Ridge, 1=Lasso</span>
en.<span class="fn">fit</span>(X_train, y_train)`}</CodeBlock>

          <TableWrapper>
            <table>
              <thead>
                <tr><th>Model</th><th>Penalty</th><th>When to Use</th></tr>
              </thead>
              <tbody>
                <tr><td>LinearRegression</td><td>None</td><td>Small dataset, few features, no multicollinearity</td></tr>
                <tr><td>Ridge</td><td>L2 (‖w‖²)</td><td>All features relevant, multicollinearity present</td></tr>
                <tr><td>Lasso</td><td>L1 (‖w‖)</td><td>Feature selection needed (sparse solutions)</td></tr>
                <tr><td>ElasticNet</td><td>L1 + L2</td><td>Many features, some correlated groups</td></tr>
              </tbody>
            </table>
          </TableWrapper>
        </section>

        {/* ===================== SECTION 6: LOGISTIC REGRESSION ===================== */}
        <section className="section" id="logistic-reg">
          <div className="section-header">
            <span className="section-num">06</span>
            <h2 className="section-title">Logistic Regression</h2>
          </div>

          <p><strong>Theory:</strong> Despite the name, it&apos;s a classification algorithm. Uses the sigmoid function σ(z) = 1/(1+e⁻ᶻ) to squash linear output to [0,1] probability. Decision boundary at P=0.5.</p>

          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.linear_model <span class="imp">import</span> <span class="cls">LogisticRegression</span>
<span class="imp">from</span> sklearn.datasets <span class="imp">import</span> load_breast_cancer
<span class="imp">from</span> sklearn.metrics <span class="imp">import</span> accuracy_score, classification_report

X, y = load_breast_cancer(return_X_y=<span class="kw">True</span>)
X_train, X_test, y_train, y_test = <span class="fn">train_test_split</span>(X, y, test_size=<span class="num">0.2</span>)

<span class="cm"># Scaling is important for Logistic Regression!</span>
<span class="imp">from</span> sklearn.preprocessing <span class="imp">import</span> <span class="cls">StandardScaler</span>
sc = <span class="cls">StandardScaler</span>()
X_train = sc.<span class="fn">fit_transform</span>(X_train)
X_test  = sc.<span class="fn">transform</span>(X_test)

model = <span class="cls">LogisticRegression</span>(
    C=<span class="num">1.0</span>,            <span class="cm"># Regularization: C=1/lambda, higher C = less regularization</span>
    solver=<span class="str">'lbfgs'</span>,   <span class="cm"># optimizer: liblinear, lbfgs, sag, saga, newton-cg</span>
    max_iter=<span class="num">1000</span>,   <span class="cm"># increase if convergence warning</span>
    multi_class=<span class="str">'auto'</span>  <span class="cm"># auto-selects ovr or softmax</span>
)
model.<span class="fn">fit</span>(X_train, y_train)

y_pred = model.<span class="fn">predict</span>(X_test)
y_prob = model.<span class="fn">predict_proba</span>(X_test)  <span class="cm"># shape (n, n_classes)</span>

<span class="fn">print</span>(<span class="fn">classification_report</span>(y_test, y_pred))`}</CodeBlock>
        </section>

        {/* ===================== SECTION 7: KNN ===================== */}
        <section className="section" id="knn">
          <div className="section-header">
            <span className="section-num">07</span>
            <h2 className="section-title">K-Nearest Neighbors (KNN)</h2>
          </div>

          <p><strong>Theory:</strong> Non-parametric, lazy learner. Classifies a point based on the majority class of its K nearest neighbors (using Euclidean or Minkowski distance). No training phase — entire dataset stored in memory.</p>

          <div className="info-box warn">
            <strong>Always scale features</strong> before KNN. Unscaled features with large ranges dominate the distance calculation.
          </div>

          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.neighbors <span class="imp">import</span> <span class="cls">KNeighborsClassifier</span>, <span class="cls">KNeighborsRegressor</span>
<span class="imp">from</span> sklearn.datasets <span class="imp">import</span> load_iris
<span class="imp">import</span> numpy <span class="imp">as</span> np

X, y = load_iris(return_X_y=<span class="kw">True</span>)
X_train, X_test, y_train, y_test = <span class="fn">train_test_split</span>(X, y, test_size=<span class="num">0.3</span>)

knn = <span class="cls">KNeighborsClassifier</span>(
    n_neighbors=<span class="num">5</span>,        <span class="cm"># K — try sqrt(n_samples)</span>
    metric=<span class="str">'euclidean'</span>,   <span class="cm"># 'manhattan', 'minkowski', 'cosine'</span>
    weights=<span class="str">'uniform'</span>     <span class="cm"># 'distance' weights closer neighbors more</span>
)
knn.<span class="fn">fit</span>(X_train, y_train)

<span class="fn">print</span>(<span class="str">"Accuracy:"</span>, knn.<span class="fn">score</span>(X_test, y_test))

<span class="cm"># Finding optimal K using cross-validation</span>
<span class="imp">from</span> sklearn.model_selection <span class="imp">import</span> cross_val_score

k_scores = []
<span class="kw">for</span> k <span class="kw">in</span> <span class="fn">range</span>(<span class="num">1</span>, <span class="num">21</span>):
    knn = <span class="cls">KNeighborsClassifier</span>(n_neighbors=k)
    scores = <span class="fn">cross_val_score</span>(knn, X, y, cv=<span class="num">5</span>)
    k_scores.<span class="fn">append</span>(scores.<span class="fn">mean</span>())

best_k = np.<span class="fn">argmax</span>(k_scores) + <span class="num">1</span>
<span class="fn">print</span>(<span class="str">f"Best K: {best_k}, Score: {k_scores[best_k-1]:.4f}"</span>)`}</CodeBlock>
        </section>

        {/* ===================== SECTION 8: SVM ===================== */}
        <section className="section" id="svm">
          <div className="section-header">
            <span className="section-num">08</span>
            <h2 className="section-title">Support Vector Machine (SVM)</h2>
          </div>

          <p><strong>Theory:</strong> Finds the hyperplane that maximizes the margin between classes. Support vectors are the data points closest to the hyperplane. The kernel trick maps non-linear data to higher dimensions where a linear hyperplane can separate classes.</p>

          <CodeBlock lang="PYTHON" desc="SVC classifier">{`<span class="imp">from</span> sklearn.svm <span class="imp">import</span> <span class="cls">SVC</span>, <span class="cls">SVR</span>

<span class="cm"># Classification</span>
svc = <span class="cls">SVC</span>(
    C=<span class="num">1.0</span>,              <span class="cm"># regularization: smaller C = wider margin, more violations</span>
    kernel=<span class="str">'rbf'</span>,      <span class="cm"># 'linear', 'poly', 'rbf', 'sigmoid'</span>
    gamma=<span class="str">'scale'</span>,     <span class="cm"># RBF: 'scale'=1/(n_features*X.var()), 'auto'=1/n_features</span>
    probability=<span class="kw">True</span>   <span class="cm"># enable predict_proba (uses Platt scaling — slower)</span>
)
svc.<span class="fn">fit</span>(X_train, y_train)

<span class="cm"># Regression</span>
svr = <span class="cls">SVR</span>(kernel=<span class="str">'rbf'</span>, C=<span class="num">100</span>, epsilon=<span class="num">0.1</span>)
svr.<span class="fn">fit</span>(X_train, y_train)

<span class="cm"># Kernels summary:</span>
<span class="cm"># linear  → best for linearly separable data, high-dim text</span>
<span class="cm"># rbf     → most versatile, default choice for non-linear</span>
<span class="cm"># poly    → polynomial features implicitly; sensitive to params</span>`}</CodeBlock>

          <div className="info-box tip">
            <strong>SVM Tips:</strong> Always scale features. Start with RBF kernel. Tune C and gamma together using GridSearchCV. SVM is slow on large datasets (&gt;10k samples) — consider LinearSVC instead.
          </div>
        </section>

        {/* ===================== SECTION 9: DECISION TREE ===================== */}
        <section className="section" id="dtree">
          <div className="section-header">
            <span className="section-num">09</span>
            <h2 className="section-title">Decision Tree</h2>
          </div>

          <p><strong>Theory:</strong> Recursively partitions data using the feature-split that maximizes information gain (entropy reduction) or minimizes Gini impurity. Produces an interpretable tree structure.</p>

          <p><strong>Gini Impurity:</strong> G = 1 - Σpᵢ² (0 = pure node, 0.5 = most impure)</p>
          <p><strong>Information Gain:</strong> IG = Entropy(parent) - Σ(weighted Entropy of children)</p>

          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.tree <span class="imp">import</span> <span class="cls">DecisionTreeClassifier</span>, <span class="cls">DecisionTreeRegressor</span>
<span class="imp">from</span> sklearn.tree <span class="imp">import</span> export_text, plot_tree
<span class="imp">import</span> matplotlib.pyplot <span class="imp">as</span> plt

clf = <span class="cls">DecisionTreeClassifier</span>(
    criterion=<span class="str">'gini'</span>,    <span class="cm"># or 'entropy'</span>
    max_depth=<span class="num">5</span>,          <span class="cm"># limit tree depth to prevent overfitting</span>
    min_samples_split=<span class="num">2</span>, <span class="cm"># min samples to split a node</span>
    min_samples_leaf=<span class="num">1</span>,  <span class="cm"># min samples in a leaf</span>
    random_state=<span class="num">42</span>
)
clf.<span class="fn">fit</span>(X_train, y_train)

<span class="cm"># Feature importances</span>
importances = clf.<span class="attr">feature_importances_</span>
<span class="fn">print</span>(<span class="str">"Feature importances:"</span>, importances)

<span class="cm"># Visualize tree as text</span>
<span class="fn">print</span>(<span class="fn">export_text</span>(clf, feature_names=iris.<span class="attr">feature_names</span>))

<span class="cm"># Visualize as plot</span>
plt.<span class="fn">figure</span>(figsize=(<span class="num">20</span>, <span class="num">8</span>))
<span class="fn">plot_tree</span>(clf, feature_names=iris.<span class="attr">feature_names</span>,
          class_names=iris.<span class="attr">target_names</span>, filled=<span class="kw">True</span>)
plt.<span class="fn">show</span>()`}</CodeBlock>
        </section>

        {/* ===================== SECTION 10: RANDOM FOREST ===================== */}
        <section className="section" id="rf">
          <div className="section-header">
            <span className="section-num">10</span>
            <h2 className="section-title">Random Forest &amp; Ensemble Methods</h2>
          </div>

          <p><strong>Theory:</strong> Ensemble of decision trees, each trained on a bootstrap sample of data (bagging) and a random subset of features at each split. Predictions are aggregated by voting (classification) or averaging (regression). Reduces variance and overfitting vs. single trees.</p>

          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.ensemble <span class="imp">import</span> (
    <span class="cls">RandomForestClassifier</span>,
    <span class="cls">GradientBoostingClassifier</span>,
    <span class="cls">AdaBoostClassifier</span>,
    <span class="cls">BaggingClassifier</span>
)

<span class="cm"># Random Forest</span>
rf = <span class="cls">RandomForestClassifier</span>(
    n_estimators=<span class="num">100</span>,    <span class="cm"># number of trees</span>
    max_features=<span class="str">'sqrt'</span>,<span class="cm"># features per split: sqrt(n), log2(n), or int/float</span>
    max_depth=<span class="kw">None</span>,       <span class="cm"># None = fully grown trees</span>
    n_jobs=<span class="num">-1</span>,            <span class="cm"># use all CPU cores</span>
    random_state=<span class="num">42</span>
)
rf.<span class="fn">fit</span>(X_train, y_train)

<span class="cm"># Feature importance (mean decrease in impurity)</span>
<span class="imp">import</span> pandas <span class="imp">as</span> pd
feat_imp = pd.<span class="cls">Series</span>(rf.<span class="attr">feature_importances_</span>,
                     index=iris.<span class="attr">feature_names</span>).<span class="fn">sort_values</span>(ascending=<span class="kw">False</span>)
<span class="fn">print</span>(feat_imp)

<span class="cm"># Gradient Boosting — builds trees sequentially to correct errors</span>
gb = <span class="cls">GradientBoostingClassifier</span>(
    n_estimators=<span class="num">100</span>,
    learning_rate=<span class="num">0.1</span>,   <span class="cm"># shrinkage — lower = more robust, needs more trees</span>
    max_depth=<span class="num">3</span>,
    subsample=<span class="num">1.0</span>         <span class="cm"># <1 = stochastic GBM, reduces overfitting</span>
)
gb.<span class="fn">fit</span>(X_train, y_train)`}</CodeBlock>

          <TableWrapper>
            <table>
              <thead>
                <tr><th>Method</th><th>Strategy</th><th>Strength</th></tr>
              </thead>
              <tbody>
                <tr><td>Random Forest</td><td>Bagging + feature randomness</td><td>Robust, handles noise, fast</td></tr>
                <tr><td>Gradient Boosting</td><td>Sequential boosting</td><td>High accuracy, handles mixed types</td></tr>
                <tr><td>AdaBoost</td><td>Weighted boosting</td><td>Simple, good for weak learners</td></tr>
                <tr><td>Bagging</td><td>Bootstrap aggregating</td><td>Reduces variance of any estimator</td></tr>
              </tbody>
            </table>
          </TableWrapper>
        </section>

        {/* ===================== SECTION 11: NAIVE BAYES ===================== */}
        <section className="section" id="naive-bayes">
          <div className="section-header">
            <span className="section-num">11</span>
            <h2 className="section-title">Naive Bayes</h2>
          </div>

          <p><strong>Theory:</strong> Applies Bayes&apos; theorem with the &quot;naive&quot; assumption of feature independence. P(class|features) ∝ P(class) × ΠP(featureᵢ|class). Fast and works well for text classification.</p>

          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.naive_bayes <span class="imp">import</span> <span class="cls">GaussianNB</span>, <span class="cls">MultinomialNB</span>, <span class="cls">BernoulliNB</span>

<span class="cm"># GaussianNB: for continuous features (assumes Gaussian distribution)</span>
gnb = <span class="cls">GaussianNB</span>()
gnb.<span class="fn">fit</span>(X_train, y_train)
<span class="fn">print</span>(<span class="str">"Accuracy:"</span>, gnb.<span class="fn">score</span>(X_test, y_test))

<span class="cm"># MultinomialNB: for count/frequency features (text classification)</span>
<span class="cm"># from sklearn.feature_extraction.text import CountVectorizer</span>
mnb = <span class="cls">MultinomialNB</span>(alpha=<span class="num">1.0</span>)   <span class="cm"># alpha: Laplace smoothing</span>

<span class="cm"># BernoulliNB: for binary/boolean features</span>
bnb = <span class="cls">BernoulliNB</span>()

<span class="cm"># Class probabilities</span>
<span class="fn">print</span>(<span class="str">"Prior probs:"</span>, gnb.<span class="attr">class_prior_</span>)
<span class="fn">print</span>(<span class="str">"Posterior  :"</span>, gnb.<span class="fn">predict_proba</span>(X_test[:<span class="num">3</span>]))`}</CodeBlock>
        </section>

        {/* ===================== SECTION 12: KMEANS ===================== */}
        <section className="section" id="kmeans">
          <div className="section-header">
            <span className="section-num">12</span>
            <h2 className="section-title">K-Means Clustering</h2>
          </div>

          <p><strong>Theory:</strong> Partitions data into K clusters by minimizing within-cluster sum of squares (inertia). Algorithm: (1) Initialize K centroids, (2) Assign each point to nearest centroid, (3) Update centroid to cluster mean, (4) Repeat until convergence.</p>

          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.cluster <span class="imp">import</span> <span class="cls">KMeans</span>
<span class="imp">from</span> sklearn.preprocessing <span class="imp">import</span> <span class="cls">StandardScaler</span>
<span class="imp">from</span> sklearn.datasets <span class="imp">import</span> make_blobs

X, _ = <span class="fn">make_blobs</span>(n_samples=<span class="num">300</span>, centers=<span class="num">4</span>, random_state=<span class="num">42</span>)

km = <span class="cls">KMeans</span>(
    n_clusters=<span class="num">4</span>,
    init=<span class="str">'k-means++'</span>,  <span class="cm"># smart initialization (better than random)</span>
    n_init=<span class="num">10</span>,          <span class="cm"># number of runs with different seeds</span>
    max_iter=<span class="num">300</span>,       <span class="cm"># max iterations per run</span>
    random_state=<span class="num">42</span>
)
labels = km.<span class="fn">fit_predict</span>(X)   <span class="cm"># fit + return cluster labels</span>

<span class="fn">print</span>(<span class="str">"Inertia (WCSS):"</span>, km.<span class="attr">inertia_</span>)   <span class="cm"># lower = tighter clusters</span>
<span class="fn">print</span>(<span class="str">"Centroids     :"</span>, km.<span class="attr">cluster_centers_</span>)

<span class="cm"># Elbow method to find optimal K</span>
inertias = []
<span class="kw">for</span> k <span class="kw">in</span> <span class="fn">range</span>(<span class="num">1</span>, <span class="num">11</span>):
    km = <span class="cls">KMeans</span>(n_clusters=k, random_state=<span class="num">42</span>, n_init=<span class="num">10</span>)
    km.<span class="fn">fit</span>(X)
    inertias.<span class="fn">append</span>(km.<span class="attr">inertia_</span>)

<span class="cm"># Plot inertias vs k — "elbow" point is optimal K</span>

<span class="cm"># Silhouette score: measures how similar a point is to its cluster vs others</span>
<span class="cm"># Range: -1 to 1; higher is better</span>
<span class="imp">from</span> sklearn.metrics <span class="imp">import</span> silhouette_score
score = <span class="fn">silhouette_score</span>(X, labels)
<span class="fn">print</span>(<span class="str">f"Silhouette Score: {score:.4f}"</span>)`}</CodeBlock>
        </section>

        {/* ===================== SECTION 13: DBSCAN ===================== */}
        <section className="section" id="dbscan">
          <div className="section-header">
            <span className="section-num">13</span>
            <h2 className="section-title">DBSCAN</h2>
          </div>

          <p><strong>Theory:</strong> Density-Based Spatial Clustering. Groups points within high-density regions. Points not in any cluster are labelled as noise (label = -1). Unlike K-Means, finds clusters of arbitrary shape and doesn&apos;t require specifying K.</p>

          <div className="two-col">
            <div className="card">
              <div className="card-title">eps (ε)</div>
              <div className="card-desc">Max distance between two points to be in the same neighborhood. Think of it as cluster &quot;radius&quot;.</div>
            </div>
            <div className="card">
              <div className="card-title">min_samples</div>
              <div className="card-desc">Min points in a neighborhood to form a core point. Higher = stricter = more noise.</div>
            </div>
          </div>

          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.cluster <span class="imp">import</span> <span class="cls">DBSCAN</span>
<span class="imp">from</span> sklearn.preprocessing <span class="imp">import</span> <span class="cls">StandardScaler</span>

X_scaled = <span class="cls">StandardScaler</span>().<span class="fn">fit_transform</span>(X)

db = <span class="cls">DBSCAN</span>(
    eps=<span class="num">0.3</span>,           <span class="cm"># neighborhood radius</span>
    min_samples=<span class="num">10</span>    <span class="cm"># min neighbors to be a core point</span>
)
labels = db.<span class="fn">fit_predict</span>(X_scaled)

n_clusters = <span class="fn">len</span>(<span class="fn">set</span>(labels)) - (<span class="num">1</span> <span class="kw">if</span> <span class="num">-1</span> <span class="kw">in</span> labels <span class="kw">else</span> <span class="num">0</span>)
n_noise    = <span class="fn">list</span>(labels).<span class="fn">count</span>(<span class="num">-1</span>)

<span class="fn">print</span>(<span class="str">f"Clusters found: {n_clusters}"</span>)
<span class="fn">print</span>(<span class="str">f"Noise points  : {n_noise}"</span>)

<span class="cm"># Tip: use NearestNeighbors to find a good eps</span>
<span class="imp">from</span> sklearn.neighbors <span class="imp">import</span> <span class="cls">NearestNeighbors</span>
nn = <span class="cls">NearestNeighbors</span>(n_neighbors=<span class="num">2</span>)
nn.<span class="fn">fit</span>(X_scaled)
distances, _ = nn.<span class="fn">kneighbors</span>(X_scaled)
<span class="cm"># sort and plot distances — the "knee" point is optimal eps</span>`}</CodeBlock>
        </section>

        {/* ===================== SECTION 14: PCA ===================== */}
        <section className="section" id="pca">
          <div className="section-header">
            <span className="section-num">14</span>
            <h2 className="section-title">Principal Component Analysis (PCA)</h2>
          </div>

          <p><strong>Theory:</strong> Unsupervised dimensionality reduction. Finds orthogonal directions (principal components) of maximum variance. Each PC is a linear combination of original features. Helps with visualization, noise reduction, and speeding up other algorithms.</p>

          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.decomposition <span class="imp">import</span> <span class="cls">PCA</span>
<span class="imp">from</span> sklearn.preprocessing <span class="imp">import</span> <span class="cls">StandardScaler</span>

<span class="cm"># ALWAYS scale before PCA!</span>
X_scaled = <span class="cls">StandardScaler</span>().<span class="fn">fit_transform</span>(X)

<span class="cm"># Step 1: fit with all components to see explained variance</span>
pca_full = <span class="cls">PCA</span>()
pca_full.<span class="fn">fit</span>(X_scaled)

<span class="fn">print</span>(<span class="str">"Variance ratios:"</span>, pca_full.<span class="attr">explained_variance_ratio_</span>)
<span class="fn">print</span>(<span class="str">"Cumulative    :"</span>, pca_full.<span class="attr">explained_variance_ratio_</span>.<span class="fn">cumsum</span>())

<span class="cm"># Step 2: choose n_components that explain ~95% variance</span>
pca = <span class="cls">PCA</span>(n_components=<span class="num">2</span>)
X_pca = pca.<span class="fn">fit_transform</span>(X_scaled)

<span class="fn">print</span>(<span class="str">f"Reduced: {X_scaled.shape} → {X_pca.shape}"</span>)

<span class="cm"># Or automatically select components for 95% variance</span>
pca_95 = <span class="cls">PCA</span>(n_components=<span class="num">0.95</span>)
X_pca_95 = pca_95.<span class="fn">fit_transform</span>(X_scaled)
<span class="fn">print</span>(<span class="str">f"Components to explain 95%: {pca_95.n_components_}"</span>)

<span class="cm"># Loadings: how much each original feature contributes</span>
<span class="fn">print</span>(<span class="str">"Components (loadings):"</span>, pca.<span class="attr">components_</span>)`}</CodeBlock>
        </section>

        {/* ===================== SECTION 15: HIERARCHICAL ===================== */}
        <section className="section" id="hierarchical">
          <div className="section-header">
            <span className="section-num">15</span>
            <h2 className="section-title">Hierarchical Clustering</h2>
          </div>

          <p><strong>Theory:</strong> Builds a tree (dendrogram) of nested clusters. Agglomerative (bottom-up): starts with each point as its own cluster, merges closest pairs. Linkage criterion determines how distance between clusters is measured.</p>

          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.cluster <span class="imp">import</span> <span class="cls">AgglomerativeClustering</span>
<span class="imp">from</span> scipy.cluster.hierarchy <span class="imp">import</span> dendrogram, linkage
<span class="imp">import</span> matplotlib.pyplot <span class="imp">as</span> plt

<span class="cm"># sklearn clustering</span>
agg = <span class="cls">AgglomerativeClustering</span>(
    n_clusters=<span class="num">3</span>,
    linkage=<span class="str">'ward'</span>   <span class="cm"># 'ward','complete','average','single'</span>
)
labels = agg.<span class="fn">fit_predict</span>(X_scaled)

<span class="cm"># Dendrogram using scipy</span>
linked = <span class="fn">linkage</span>(X_scaled, method=<span class="str">'ward'</span>)
plt.<span class="fn">figure</span>(figsize=(<span class="num">10</span>, <span class="num">5</span>))
<span class="fn">dendrogram</span>(linked, truncate_mode=<span class="str">'lastp'</span>, p=<span class="num">12</span>)
plt.<span class="fn">title</span>(<span class="str">'Dendrogram'</span>)
plt.<span class="fn">show</span>()`}</CodeBlock>

          <TableWrapper>
            <table>
              <thead>
                <tr><th>Linkage</th><th>Distance Between Clusters</th><th>Best For</th></tr>
              </thead>
              <tbody>
                <tr><td>ward</td><td>Minimizes variance increase</td><td>Compact clusters (most common)</td></tr>
                <tr><td>complete</td><td>Max distance between points</td><td>Compact, equal-sized clusters</td></tr>
                <tr><td>average</td><td>Avg distance between all pairs</td><td>Balanced clusters</td></tr>
                <tr><td>single</td><td>Min distance (nearest neighbor)</td><td>Elongated/chain clusters</td></tr>
              </tbody>
            </table>
          </TableWrapper>
        </section>

        {/* ===================== SECTION 16: METRICS ===================== */}
        <section className="section" id="metrics">
          <div className="section-header">
            <span className="section-num">16</span>
            <h2 className="section-title">Metrics &amp; Evaluation</h2>
          </div>

          <h3>Classification Metrics</h3>
          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.metrics <span class="imp">import</span> (
    accuracy_score, precision_score, recall_score, f1_score,
    confusion_matrix, classification_report, roc_auc_score, roc_curve
)

<span class="cm"># Core metrics</span>
<span class="fn">print</span>(<span class="str">"Accuracy :"</span>, <span class="fn">accuracy_score</span>(y_test, y_pred))      <span class="cm"># (TP+TN)/Total</span>
<span class="fn">print</span>(<span class="str">"Precision:"</span>, <span class="fn">precision_score</span>(y_test, y_pred))     <span class="cm"># TP/(TP+FP)</span>
<span class="fn">print</span>(<span class="str">"Recall   :"</span>, <span class="fn">recall_score</span>(y_test, y_pred))        <span class="cm"># TP/(TP+FN)</span>
<span class="fn">print</span>(<span class="str">"F1       :"</span>, <span class="fn">f1_score</span>(y_test, y_pred))            <span class="cm"># 2*P*R/(P+R)</span>

<span class="cm"># Confusion matrix</span>
cm = <span class="fn">confusion_matrix</span>(y_test, y_pred)
<span class="fn">print</span>(cm)
<span class="cm"># [[TN, FP]</span>
<span class="cm">#  [FN, TP]]</span>

<span class="cm"># Full report</span>
<span class="fn">print</span>(<span class="fn">classification_report</span>(y_test, y_pred, target_names=iris.<span class="attr">target_names</span>))

<span class="cm"># ROC-AUC (binary classification)</span>
y_prob = model.<span class="fn">predict_proba</span>(X_test)[:, <span class="num">1</span>]   <span class="cm"># prob of positive class</span>
auc = <span class="fn">roc_auc_score</span>(y_test, y_prob)
fpr, tpr, thresholds = <span class="fn">roc_curve</span>(y_test, y_prob)
<span class="cm"># AUC=0.5 random, AUC=1.0 perfect</span>

<span class="cm"># Multiclass: average='micro','macro','weighted'</span>
<span class="fn">f1_score</span>(y_test, y_pred, average=<span class="str">'weighted'</span>)`}</CodeBlock>

          <h3>Regression Metrics</h3>
          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.metrics <span class="imp">import</span> (
    mean_absolute_error, mean_squared_error,
    root_mean_squared_error, r2_score
)

mae  = <span class="fn">mean_absolute_error</span>(y_test, y_pred)   <span class="cm"># avg |actual - pred|</span>
mse  = <span class="fn">mean_squared_error</span>(y_test, y_pred)    <span class="cm"># avg (actual - pred)²</span>
rmse = <span class="fn">root_mean_squared_error</span>(y_test, y_pred) <span class="cm"># sqrt(MSE), same units as y</span>
r2   = <span class="fn">r2_score</span>(y_test, y_pred)              <span class="cm"># 1 - SS_res/SS_tot</span>

<span class="fn">print</span>(<span class="str">f"MAE : {mae:.4f}"</span>)
<span class="fn">print</span>(<span class="str">f"RMSE: {rmse:.4f}"</span>)
<span class="fn">print</span>(<span class="str">f"R²  : {r2:.4f}"</span>)`}</CodeBlock>

          <TableWrapper>
            <table>
              <thead>
                <tr><th>Metric</th><th>Formula</th><th>Range</th><th>When to Use</th></tr>
              </thead>
              <tbody>
                <tr><td>Accuracy</td><td>(TP+TN)/N</td><td>[0,1]</td><td>Balanced classes</td></tr>
                <tr><td>Precision</td><td>TP/(TP+FP)</td><td>[0,1]</td><td>FP is costly (spam filter)</td></tr>
                <tr><td>Recall</td><td>TP/(TP+FN)</td><td>[0,1]</td><td>FN is costly (cancer detection)</td></tr>
                <tr><td>F1</td><td>2PR/(P+R)</td><td>[0,1]</td><td>Imbalanced classes</td></tr>
                <tr><td>ROC-AUC</td><td>Area under ROC curve</td><td>[0,1]</td><td>Binary, ranking quality</td></tr>
                <tr><td>R²</td><td>1 - SS_res/SS_tot</td><td>(-∞,1]</td><td>Regression explained variance</td></tr>
              </tbody>
            </table>
          </TableWrapper>
        </section>

        {/* ===================== SECTION 17: CROSS VALIDATION ===================== */}
        <section className="section" id="cv">
          <div className="section-header">
            <span className="section-num">17</span>
            <h2 className="section-title">Cross-Validation</h2>
          </div>

          <p><strong>Theory:</strong> More robust model evaluation. K-Fold splits data into K folds; trains on K-1, tests on 1, rotating through all K combinations. Final score is the mean across all folds.</p>

          <CodeBlock lang="PYTHON">{`<span class="imp">from</span> sklearn.model_selection <span class="imp">import</span> (
    cross_val_score, cross_validate, KFold, StratifiedKFold, LeaveOneOut
)

<span class="cm"># Simple k-fold CV (returns array of scores per fold)</span>
scores = <span class="fn">cross_val_score</span>(
    model, X, y,
    cv=<span class="num">5</span>,              <span class="cm"># 5-fold</span>
    scoring=<span class="str">'accuracy'</span> <span class="cm"># 'f1','roc_auc','r2','neg_mean_squared_error'</span>
)
<span class="fn">print</span>(<span class="str">f"CV Scores  : {scores}"</span>)
<span class="fn">print</span>(<span class="str">f"Mean ± Std : {scores.mean():.4f} ± {scores.std():.4f}"</span>)

<span class="cm"># Stratified K-Fold — preserves class ratio in each fold</span>
skf = <span class="cls">StratifiedKFold</span>(n_splits=<span class="num">5</span>, shuffle=<span class="kw">True</span>, random_state=<span class="num">42</span>)
scores_strat = <span class="fn">cross_val_score</span>(model, X, y, cv=skf, scoring=<span class="str">'f1_weighted'</span>)

<span class="cm"># cross_validate: returns multiple metrics + fit/score times</span>
cv_results = <span class="fn">cross_validate</span>(
    model, X, y, cv=<span class="num">5</span>,
    scoring=[<span class="str">'accuracy'</span>, <span class="str">'f1_weighted'</span>],
    return_train_score=<span class="kw">True</span>
)
<span class="fn">print</span>(cv_results[<span class="str">'test_accuracy'</span>])
<span class="fn">print</span>(cv_results[<span class="str">'train_accuracy'</span>])`}</CodeBlock>
        </section>

        {/* ===================== SECTION 18: TUNING ===================== */}
        <section className="section" id="tuning">
          <div className="section-header">
            <span className="section-num">18</span>
            <h2 className="section-title">Hyperparameter Tuning</h2>
          </div>

          <h3>Grid Search CV</h3>
          <CodeBlock lang="PYTHON" desc="exhaustive search over parameter grid">{`<span class="imp">from</span> sklearn.model_selection <span class="imp">import</span> <span class="cls">GridSearchCV</span>, <span class="cls">RandomizedSearchCV</span>
<span class="imp">from</span> sklearn.svm <span class="imp">import</span> <span class="cls">SVC</span>

param_grid = {
    <span class="str">'C'</span>:      [<span class="num">0.1</span>, <span class="num">1</span>, <span class="num">10</span>, <span class="num">100</span>],
    <span class="str">'gamma'</span>:  [<span class="str">'scale'</span>, <span class="str">'auto'</span>, <span class="num">0.01</span>, <span class="num">0.001</span>],
    <span class="str">'kernel'</span>: [<span class="str">'rbf'</span>, <span class="str">'linear'</span>]
}

grid = <span class="cls">GridSearchCV</span>(
    <span class="cls">SVC</span>(),
    param_grid,
    cv=<span class="num">5</span>,
    scoring=<span class="str">'accuracy'</span>,
    n_jobs=<span class="num">-1</span>,
    verbose=<span class="num">1</span>
)
grid.<span class="fn">fit</span>(X_train, y_train)

<span class="fn">print</span>(<span class="str">"Best params:"</span>, grid.<span class="attr">best_params_</span>)
<span class="fn">print</span>(<span class="str">"Best score :"</span>, grid.<span class="attr">best_score_</span>)

best_model = grid.<span class="attr">best_estimator_</span>
<span class="fn">print</span>(<span class="str">"Test score :"</span>, best_model.<span class="fn">score</span>(X_test, y_test))`}</CodeBlock>

          <h3>Randomized Search CV</h3>
          <CodeBlock lang="PYTHON" desc="faster — samples n random parameter combos">{`<span class="imp">from</span> scipy.stats <span class="imp">import</span> loguniform, randint

param_dist = {
    <span class="str">'C'</span>:          <span class="fn">loguniform</span>(<span class="num">1e-3</span>, <span class="num">1e3</span>),   <span class="cm"># continuous log-uniform</span>
    <span class="str">'gamma'</span>:      <span class="fn">loguniform</span>(<span class="num">1e-4</span>, <span class="num">1e-1</span>),
    <span class="str">'kernel'</span>:     [<span class="str">'rbf'</span>, <span class="str">'linear'</span>]
}

rand_search = <span class="cls">RandomizedSearchCV</span>(
    <span class="cls">SVC</span>(), param_dist,
    n_iter=<span class="num">50</span>,          <span class="cm"># number of parameter settings sampled</span>
    cv=<span class="num">5</span>, scoring=<span class="str">'accuracy'</span>, n_jobs=<span class="num">-1</span>, random_state=<span class="num">42</span>
)
rand_search.<span class="fn">fit</span>(X_train, y_train)
<span class="fn">print</span>(<span class="str">"Best params:"</span>, rand_search.<span class="attr">best_params_</span>)`}</CodeBlock>
        </section>

        {/* ===================== SECTION 19: PIPELINE ===================== */}
        <section className="section" id="pipeline">
          <div className="section-header">
            <span className="section-num">19</span>
            <h2 className="section-title">Pipelines</h2>
          </div>

          <p><strong>Theory:</strong> Chains multiple steps (preprocessing + model) into a single object. Ensures the same transformations are applied consistently to train and test data, and prevents data leakage in cross-validation.</p>

          <CodeBlock lang="PYTHON" desc="complete pipeline with preprocessing + model">{`<span class="imp">from</span> sklearn.pipeline <span class="imp">import</span> <span class="cls">Pipeline</span>, make_pipeline
<span class="imp">from</span> sklearn.preprocessing <span class="imp">import</span> <span class="cls">StandardScaler</span>
<span class="imp">from</span> sklearn.svm <span class="imp">import</span> <span class="cls">SVC</span>
<span class="imp">from</span> sklearn.decomposition <span class="imp">import</span> <span class="cls">PCA</span>

<span class="cm"># Method 1: named steps</span>
pipe = <span class="cls">Pipeline</span>(steps=[
    (<span class="str">'scaler'</span>,  <span class="cls">StandardScaler</span>()),
    (<span class="str">'pca'</span>,     <span class="cls">PCA</span>(n_components=<span class="num">2</span>)),
    (<span class="str">'clf'</span>,     <span class="cls">SVC</span>(kernel=<span class="str">'rbf'</span>))
])

<span class="cm"># Method 2: make_pipeline (auto-names steps)</span>
pipe2 = <span class="fn">make_pipeline</span>(<span class="cls">StandardScaler</span>(), <span class="cls">SVC</span>())

<span class="cm"># Use exactly like a single model</span>
pipe.<span class="fn">fit</span>(X_train, y_train)
<span class="fn">print</span>(<span class="str">"Accuracy:"</span>, pipe.<span class="fn">score</span>(X_test, y_test))

<span class="cm"># Access individual steps</span>
<span class="fn">print</span>(pipe.<span class="fn">named_steps</span>[<span class="str">'scaler'</span>].<span class="attr">mean_</span>)
<span class="fn">print</span>(pipe[<span class="num">0</span>])  <span class="cm"># same as named_steps['scaler']</span>

<span class="cm"># Pipeline with GridSearchCV — param naming: step__param</span>
param_grid = {
    <span class="str">'pca__n_components'</span>: [<span class="num">2</span>, <span class="num">3</span>, <span class="num">4</span>],
    <span class="str">'clf__C'</span>:            [<span class="num">0.1</span>, <span class="num">1</span>, <span class="num">10</span>],
    <span class="str">'clf__kernel'</span>:       [<span class="str">'rbf'</span>, <span class="str">'linear'</span>]
}
grid = <span class="cls">GridSearchCV</span>(pipe, param_grid, cv=<span class="num">5</span>)
grid.<span class="fn">fit</span>(X_train, y_train)
<span class="fn">print</span>(grid.<span class="attr">best_params_</span>)`}</CodeBlock>

          <h3>Full End-to-End Example</h3>
          <CodeBlock lang="PYTHON" desc="realistic mixed-type data pipeline">{`<span class="imp">from</span> sklearn.pipeline <span class="imp">import</span> <span class="cls">Pipeline</span>
<span class="imp">from</span> sklearn.compose <span class="imp">import</span> <span class="cls">ColumnTransformer</span>
<span class="imp">from</span> sklearn.preprocessing <span class="imp">import</span> <span class="cls">StandardScaler</span>, <span class="cls">OneHotEncoder</span>
<span class="imp">from</span> sklearn.impute <span class="imp">import</span> <span class="cls">SimpleImputer</span>
<span class="imp">from</span> sklearn.ensemble <span class="imp">import</span> <span class="cls">RandomForestClassifier</span>

num_cols = [<span class="str">'age'</span>, <span class="str">'fare'</span>]
cat_cols = [<span class="str">'sex'</span>, <span class="str">'embarked'</span>]

num_pipeline = <span class="cls">Pipeline</span>([
    (<span class="str">'imputer'</span>, <span class="cls">SimpleImputer</span>(strategy=<span class="str">'median'</span>)),
    (<span class="str">'scaler'</span>,  <span class="cls">StandardScaler</span>())
])

cat_pipeline = <span class="cls">Pipeline</span>([
    (<span class="str">'imputer'</span>, <span class="cls">SimpleImputer</span>(strategy=<span class="str">'most_frequent'</span>)),
    (<span class="str">'ohe'</span>,     <span class="cls">OneHotEncoder</span>(handle_unknown=<span class="str">'ignore'</span>))
])

preprocessor = <span class="cls">ColumnTransformer</span>([
    (<span class="str">'num'</span>, num_pipeline, num_cols),
    (<span class="str">'cat'</span>, cat_pipeline, cat_cols)
])

full_pipeline = <span class="cls">Pipeline</span>([
    (<span class="str">'preprocessor'</span>, preprocessor),
    (<span class="str">'clf'</span>, <span class="cls">RandomForestClassifier</span>(n_estimators=<span class="num">100</span>, random_state=<span class="num">42</span>))
])

full_pipeline.<span class="fn">fit</span>(X_train, y_train)
<span class="fn">print</span>(<span class="str">"Accuracy:"</span>, full_pipeline.<span class="fn">score</span>(X_test, y_test))`}</CodeBlock>

          <div className="info-box tip">
            <strong>Best Practice:</strong> Always wrap your entire workflow in a Pipeline before cross-validation or GridSearchCV. Fitting the scaler outside the pipeline on all data is a common data-leakage mistake.
          </div>

          <hr className="divider" />
          <p className="footer-text">
            scikit-learn Complete Reference Notes · Based on sklearn documentation &amp; course material
          </p>
        </section>
      </main>
    </div>
  );
}
