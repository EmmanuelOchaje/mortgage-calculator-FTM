 <div className="w-sm">
          {system.map((item, index) => (
            <Image src={selected === index && item.img} />
          ))}
        </div>

        <div>
          <div className="my-10 md:my-0 border-b pb-10 border-gray-400 text-white w-md font2 text-xl">
            <div className="flex gap-10 uppercase mb-6 text-md font1">
              {["moon", "mars", "europa", "titan"].map((item, index) => (
                <Link
                  href={""}
                  className={`${selected === index ? "border-b-4 py-3" : "py-3"}`}
                  onClick={() => setSelected(index)}
                >
                  {item}
                </Link>
              ))}
            </div>
            <div className="font1">
              {system.map((item, index) => (
                <>
                  <h1 className="text-8xl font2 mb-4 uppercase">
                    {selected === index && item.name}
                  </h1>
                  <p className="leading-10 font-light">
                    {selected === index && item.text}
                  </p>
                </>
              ))}
            </div>
          </div>
          <div className="flex gap-20 uppercase my-4">
            <div>
              <p className="font1 text-md my-3 tracking-widest">
                avg. distance
              </p>
              {system.map((item, index) => (
                <p className="font2 font-medium text-3xl">
                  {selected === index && item.avg_distance}
                </p>
              ))}
            </div>
            <div>
              <p className="font1 text-md my-3 tracking-widest">
                est. travel time
              </p>
              {system.map((item, index) => (
                <p className="font2 font-medium text-3xl">
                  {selected === index && item.est_travel}
                </p>
              ))}
              {/* <p className="font2 font-medium text-3xl">9 months</p> */}
            </div>
          </div>
        </div>