const Settings = () => {
  return (

    <div>

      {/* HEADER */}
      <div className="mb-8">

        <h1 className="text-4xl font-bold text-slate-800">
          Settings
        </h1>

        <p className="text-slate-500 mt-2">
          Application configuration and information
        </p>

      </div>

      {/* APP INFO */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">

        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          System Information
        </h2>

        <div className="space-y-5">

          <div>

            <p className="text-sm text-slate-500">
              Application Name
            </p>

            <p className="font-semibold text-slate-800">
              Caesar Inventory System
            </p>

          </div>

          <div>

            <p className="text-sm text-slate-500">
              Version
            </p>

            <p className="font-semibold text-slate-800">
              1.0.0
            </p>

          </div>

          <div>

            <p className="text-sm text-slate-500">
              Framework
            </p>

            <p className="font-semibold text-slate-800">
              React + AdonisJS
            </p>

          </div>

          <div>

            <p className="text-sm text-slate-500">
              Database
            </p>

            <p className="font-semibold text-slate-800">
              SQLite
            </p>

          </div>

          <div>

            <p className="text-sm text-slate-500">
              Developer
            </p>

            <p className="font-semibold text-slate-800">
              Caesar Aidarus
            </p>

          </div>

        </div>

      </div>

    </div>

  );
};

export default Settings;